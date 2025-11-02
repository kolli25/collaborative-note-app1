
"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center bg-linear-to-br from-slate-900 via-blue-900 to-blue-800 text-white p-6">
      <h1 className="text-4xl font-bold mb-4">Collaborative Notes</h1>
      <p className="text-lg text-blue-100 mb-6 max-w-xl">
        Create, edit, and share notes in real-time — built for productivity and
        collaboration.
      </p>
      <Link
        href="/notes"
        className=" bg-blue-600 hover:bg-blue-700px-6 py-3 rounded-lg text-white font-medium transition px-2"
      >
      Go to Notes
      </Link>
      <p className="mt-10 text-sm text-gray-400">
        Get Ready to Collaborate <b>Next.js 14</b> <b></b>
      </p>
    </main>
  );
}
