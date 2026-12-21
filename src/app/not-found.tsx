import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-20 flex flex-col gap-3 items-start">
      <h1 className="font-display text-4xl font-bold m-0">Page not found</h1>
      <p className="m-0 text-mu">This tool, format or page is not in the catalog yet.</p>
      <Link className="link" href="/tools">Back to the catalog</Link>
    </div>
  );
}
