"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="hi">
      <body className="font-sans">
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 text-center">
          <h1 className="text-3xl font-black text-gray-900">कुछ गलत हो गया</h1>
          <p className="mt-3 text-gray-600">{error.message || "Unexpected error"}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
          >
            दोबारा लोड करें
          </button>
        </div>
      </body>
    </html>
  );
}
