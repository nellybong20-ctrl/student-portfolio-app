import Link from "next/link";
export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">

      {/* Glow Effects */}
      <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl top-[-100px] left-[-100px]" />
      <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-5xl font-bold mb-6 text-center">
          Student Portfolio Tracker
        </h1>

        <p className="text-lg mb-8 text-gray-300 text-center max-w-xl">
          Track your projects. Log your hours. Build your career.
        </p>
        <Link
        href="/dashboard"
        className="px-6 py-3 bg-blue-500 shadow-lg shadow-blue-500/30 rounded-x1 hover:bg-blue-600 transition"
      >
        Go to Dashboard
      </Link>
        </div>
    </main>
  );
}
