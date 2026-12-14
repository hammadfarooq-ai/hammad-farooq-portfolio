import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6">
      <div className="max-w-2xl text-center">
        <p className="label-num">(404)</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,7rem)] text-fg">
          Nothing <span className="serif-accent text-accent">here.</span>
        </h1>
        <p className="lead mx-auto mt-6 max-w-md">The page you were looking for doesn’t exist or has moved.</p>
        <Link href="/" className="btn btn-primary mt-10">
          <ArrowLeft className="size-4" aria-hidden /> Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
