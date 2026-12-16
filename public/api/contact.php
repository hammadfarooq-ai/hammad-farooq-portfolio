<?php
/**
 * Contact form endpoint for the static site on Hostinger.
 *
 * Receives the form as JSON, validates it and sends it to the inbox through the Resend API.
 * The API key never ships with the website: it is read from contact-config.php, which lives
 * one level ABOVE public_html (generate it with `npm run contact-config`), or from the
 * RESEND_API_KEY environment variable.
 *
 * Responses are JSON: {"ok": true} or {"ok": false, "error": "..."}.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_line(string $value, int $max): string
{
    // Single-line fields: no control characters (blocks header-style injection), trimmed, capped.
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// ——— Configuration ———————————————————————————————————————————————
$config = [];
$configFile = dirname(__DIR__, 2) . '/contact-config.php'; // …/domains/<domain>/contact-config.php
if (is_file($configFile)) {
    $loaded = require $configFile;
    if (is_array($loaded)) {
        $config = $loaded;
    }
}
$apiKey = (string) ($config['RESEND_API_KEY'] ?? getenv('RESEND_API_KEY') ?: '');
$to = (string) ($config['CONTACT_TO_EMAIL'] ?? getenv('CONTACT_TO_EMAIL') ?: 'info@hammadfarooq.net');
$from = (string) ($config['CONTACT_FROM_EMAIL'] ?? getenv('CONTACT_FROM_EMAIL') ?: 'Portfolio Contact <contact@hammadfarooq.net>');

if ($apiKey === '') {
    error_log('contact.php: RESEND_API_KEY is not configured.');
    respond(503, ['ok' => false, 'error' => 'The contact form is not configured yet.']);
}

// ——— Same-origin only: the form on this site, not other sites or scripts ———
$host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '' && strtolower((string) parse_url($origin, PHP_URL_HOST)) !== preg_replace('/:\d+$/', '', $host)) {
    respond(403, ['ok' => false, 'error' => 'Forbidden.']);
}

// ——— Input ————————————————————————————————————————————————————————
$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw === false ? '' : $raw, true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Invalid request.']);
}

// Honeypot: real visitors never see or fill this field. Pretend success for bots.
if (trim((string) ($data['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

$topics = ['Remote role', 'Freelance project', 'AI/ML solution', 'Technical consulting'];
$topic = in_array($data['topic'] ?? '', $topics, true) ? (string) $data['topic'] : 'General enquiry';
$name = clean_line((string) ($data['name'] ?? ''), 100);
$email = clean_line((string) ($data['email'] ?? ''), 200);
$company = clean_line((string) ($data['company'] ?? ''), 120);
$message = mb_substr(trim(str_replace("\r\n", "\n", (string) ($data['message'] ?? ''))), 0, 5000);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please fill in your name, a valid email and a message.']);
}

// ——— Rate limit: 5 messages per IP per hour ——————————————————————————
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$bucket = sys_get_temp_dir() . '/hf-contact-' . hash('sha256', $ip . '|' . __FILE__);
$now = time();
$hits = [];
if (is_file($bucket)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($bucket))),
        static fn (int $t): bool => $t > $now - 3600
    );
}
if (count($hits) >= 5) {
    respond(429, ['ok' => false, 'error' => 'Too many messages. Please try again later or email directly.']);
}
$hits[] = $now;
@file_put_contents($bucket, implode(',', $hits), LOCK_EX);

// ——— Compose ——————————————————————————————————————————————————————
$who = $name . ($company !== '' ? " ({$company})" : '');
$subject = "{$topic} — {$who}";
$e = static fn (string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');

$text = "New message from the portfolio contact form\n\n"
    . "Topic:   {$topic}\n"
    . "Name:    {$name}\n"
    . "Email:   {$email}\n"
    . ($company !== '' ? "Company: {$company}\n" : '')
    . "\n{$message}\n";

$html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#16130f">'
    . '<p style="margin:0 0 16px;color:#675f55">New message from the portfolio contact form</p>'
    . '<table style="border-collapse:collapse;margin-bottom:16px">'
    . '<tr><td style="padding:2px 16px 2px 0;color:#675f55">Topic</td><td>' . $e($topic) . '</td></tr>'
    . '<tr><td style="padding:2px 16px 2px 0;color:#675f55">Name</td><td>' . $e($name) . '</td></tr>'
    . '<tr><td style="padding:2px 16px 2px 0;color:#675f55">Email</td><td><a href="mailto:' . $e($email) . '">' . $e($email) . '</a></td></tr>'
    . ($company !== '' ? '<tr><td style="padding:2px 16px 2px 0;color:#675f55">Company</td><td>' . $e($company) . '</td></tr>' : '')
    . '</table>'
    . '<div style="white-space:pre-wrap;border-left:3px solid #b53c0c;padding-left:12px">' . $e($message) . '</div>'
    . '</div>';

$payload = json_encode([
    'from' => $from,
    'to' => [$to],
    'reply_to' => $email, // "Reply" in your inbox goes straight to the visitor
    'subject' => mb_substr($subject, 0, 200),
    'text' => $text,
    'html' => $html,
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

// ——— Send via Resend ——————————————————————————————————————————————
$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
        'User-Agent: portfolio-contact-form/1.0',
    ],
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 15,
]);
$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
$curlError = curl_error($ch);
unset($ch); // frees the handle (curl_close() is a no-op since PHP 8.0 and deprecated in 8.5)

if ($response === false || $status < 200 || $status >= 300) {
    // Log Resend's reason for the site owner (hPanel → error logs); never echo it to visitors.
    error_log('contact.php: Resend failed (HTTP ' . $status . ') ' . ($curlError !== '' ? $curlError : (string) $response));
    respond(502, ['ok' => false, 'error' => 'The message could not be sent.']);
}

respond(200, ['ok' => true]);
