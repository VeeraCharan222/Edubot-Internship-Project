import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 text-white flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/40 z-0"></div>
      <div className="relative z-10 text-center max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Discover and Book Amazing Events
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-200">
          From concerts to workshops – your ticket to every experience starts here.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/register"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg text-lg"
          >
            Register
          </Link>
          <Link
            to="/events"
            className="bg-white text-purple-800 font-semibold px-6 py-3 rounded-lg text-lg hover:bg-gray-100"
          >
            Explore Events
          </Link>
        </div>
        <div className="mt-10 text-sm text-gray-300">
          Trusted by 10K+ organizers and 100K+ attendees
        </div>
      </div>
    </div>
  );
}
