"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="grid min-h-[60vh] place-content-center justify-items-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold">We could not load this page</h1>
      <button onClick={reset} className="btn btn-primary">Try again</button>
    </div>
  );
}