import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
}

export default function IndustryPage() {
  const { category } = useParams();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/events/category/${category}`);
        setEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [category]);

  const capitalized = (category || "").charAt(0).toUpperCase() + (category || "").slice(1);


  return (
    <div className="min-h-screen pt-24 px-6 bg-gradient-to-b from-blue-50 via-white to-blue-100">
      <h1 className="text-4xl font-bold text-blue-800 mb-6 text-center">
        {capitalized} Events
      </h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : events.length === 0 ? (
        <p className="text-center text-gray-500">No events found for this category.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-xl font-semibold text-blue-700">{event.title}</h3>
              <p className="text-gray-600 mt-2">{event.description}</p>
              <div className="mt-3 text-sm text-gray-500">
                📍 {event.location}
              </div>
              <div className="text-sm text-gray-500">📅 {new Date(event.date).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
