import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-site py-24 md:py-32 text-center">
      <p className="text-6xl font-bold text-surface-200 mb-4">404</p>
      <h1 className="heading-2 mb-4">Page not found</h1>
      <p className="body-lg mb-8 max-w-md mx-auto">
        This page doesn&apos;t exist or may have been moved. Check out the
        resources below.
      </p>
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <Link href="/handbook" className="btn-secondary">
          Content Handbook
        </Link>
        <Link href="/products" className="btn-secondary">
          Product Library
        </Link>
      </div>
    </div>
  );
}
