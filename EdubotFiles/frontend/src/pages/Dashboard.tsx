import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Event {
  title: string;
  date: string;
  description: string;
}

export default function Dashboard() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const storedEvents = localStorage.getItem("events");
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-purple-700 mb-10">
          Welcome to Your Dashboard
        </h1>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Link
            to="/mybookings"
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border hover:border-purple-400"
          >
            <h2 className="text-xl font-semibold text-purple-700 mb-2">
              My Bookings
            </h2>
            <p className="text-gray-600">View all your seat reservations.</p>
          </Link>

          <Link
            to="/myevents"
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border hover:border-purple-400"
          >
            <h2 className="text-xl font-semibold text-purple-700 mb-2">
              My Events
            </h2>
            <p className="text-gray-600">Manage events you've created.</p>
          </Link>

          <Link
            to="/createevent"
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border hover:border-purple-400"
          >
            <h2 className="text-xl font-semibold text-purple-700 mb-2">
              Create Event
            </h2>
            <p className="text-gray-600">Host a new event with seat booking.</p>
          </Link>
        </div>

        {/* Created Events Display */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-purple-700 mb-4">
            Created Events
          </h2>

          {events.length === 0 ? (
            <p className="text-gray-600">You haven't created any events yet.</p>
          ) : (
            <div className="grid gap-4">
              {events.map((event, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-lg shadow-sm bg-gray-50 hover:bg-purple-50 transition"
                >
                  <h3 className="text-xl font-semibold text-purple-800">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    Date: {new Date(event.date).toLocaleDateString()}
                  </p>
                  <p className="text-gray-700">{event.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
