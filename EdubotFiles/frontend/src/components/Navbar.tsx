import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [showIndustry, setShowIndustry] = useState(false);

  const toggleIndustry = () => setShowIndustry(prev => !prev);

  const industryItems = [
    { label: "Business", bg: "bg-green-100", icon: "💼", path: "/industry/business" },
    { label: "Sports", bg: "bg-purple-100", icon: "🏀", path: "/industry/sports" },
    { label: "Charity", bg: "bg-red-100", icon: "🤝", path: "/industry/charity" },
    { label: "Councils", bg: "bg-blue-100", icon: "👥", path: "/industry/councils" },
    { label: "Academic", bg: "bg-yellow-100", icon: "🎓", path: "/industry/academic" },
    { label: "Cultural", bg: "bg-cyan-100", icon: "🎭", path: "/industry/cultural" },
    { label: "Community", bg: "bg-violet-100", icon: "🧑‍🤝‍🧑", path: "/industry/community" },
    { label: "Entertainment", bg: "bg-pink-100", icon: "🎬", path: "/industry/entertainment" },
    { label: "Concert", bg: "bg-amber-100", icon: "🎸", path: "/industry/concert" }
  ];

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center relative">
        <Link to="/" className="text-xl font-extrabold text-indigo-800 tracking-wide flex items-center">
          <span className="text-2xl mr-2">🅱️</span> EVENT BOOKINGS
        </Link>

        <div className="space-x-4 hidden sm:flex items-center">
          <Link to="/features" className="text-gray-700 hover:text-indigo-600">Features</Link>

          <div className="relative">
            <button onClick={toggleIndustry} className="text-gray-700 hover:text-indigo-600 inline-flex items-center">
              Industry <span className="ml-1">▾</span>
            </button>

            {showIndustry && (
              <div className="absolute top-full mt-2 right-0 bg-white shadow-lg rounded-md w-60 z-50 p-2 space-y-2">
                {industryItems.map((item, idx) => (
                  <Link
                    to={item.path}
                    key={idx}
                    onClick={() => setShowIndustry(false)}
                    className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-md"
                  >
                    <div className={`w-8 h-8 flex items-center justify-center rounded-md text-xl ${item.bg}`}>
                      {item.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-800">{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/enterprise" className="text-gray-700 hover:text-indigo-600">Enterprise</Link>
          <Link to="/explore" className="text-gray-700 hover:text-indigo-600">Explore Events</Link>
          <Link to="/login" className="text-gray-700 hover:underline">Sign In</Link>
          <Link to="/create-event" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-medium">
            Create Event
          </Link>
        </div>
      </div>
    </nav>
  );
}
