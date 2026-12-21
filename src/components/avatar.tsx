import Image from "next/image";

/**
 * Brand mark: Hammad's chest-up cut-out portrait seated in a warm accent disc —
 * replaces the old initials. Theme-aware through CSS variables.
 */
export function Avatar({
  size = 40,
  priority = false,
  className = "",
}: {
  size?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full ring-1 ring-line-strong transition-shadow ${className}`}
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle at 50% 30%, var(--disc-from), var(--disc-to) 78%)",
      }}
    >
      <Image
        src="/brand/avatar-128.webp"
        alt=""
        aria-hidden
        width={128}
        height={128}
        priority={priority}
        sizes={`${size * 2}px`}
        className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-auto max-w-none object-contain object-bottom"
      />
    </span>
  );
}
