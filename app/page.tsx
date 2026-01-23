"use client";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-pink-500 flex items-center justify-center">
      <button
        onClick={() => alert("Tailwind + JS working ✅")}
        className="px-10 py-6 text-2xl font-bold bg-yellow-300 text-black rounded-2xl hover:bg-yellow-200 active:scale-95 transition"
      >
        CLICK ME
      </button>
    </div>
  );
}
