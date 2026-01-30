import Link from "next/link";

export default function PropertiesPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Properties</h1>
        <p className="text-gray-600 mb-6">Listing browser (placeholder).</p>
        <Link href="/" className="text-orange-600 font-semibold">← Back to Home</Link>
      </div>
    </main>
  );
}
