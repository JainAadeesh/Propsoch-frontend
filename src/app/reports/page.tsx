import Link from "next/link";

export default function ReportsPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Sample Reports</h1>
        <p className="text-gray-600 mb-6">Downloadable POM report samples (placeholder).</p>
        <Link href="/" className="text-orange-600 font-semibold">← Back to Home</Link>
      </div>
    </main>
  );
}
