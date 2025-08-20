import React, { useState } from "react";
import { toast } from "sonner";

interface EventData {
  id: string;
  title: string;
  date: string;
  description: string;
}

export default function CreateEvent() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !date || !description) {
      toast.error("Please fill out all fields");
      return;
    }

    const newEvent: EventData = {
      id: crypto.randomUUID(),
      title,
      date,
      description,
    };

    const existingEvents = JSON.parse(localStorage.getItem("events") || "[]");
    localStorage.setItem("events", JSON.stringify([newEvent, ...existingEvents]));

    toast.success("🎉 Event Created Successfully!");
    
    // clear the form after success
    setTitle("");
    setDate("");
    setDescription("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-200 py-12 px-6">
      <div className="max-w-xl mx-auto bg-white p-10 rounded-xl shadow-xl border border-purple-200">
        <h2 className="text-4xl font-bold text-center text-purple-700 mb-8">Create New Event</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Event Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Awesome Concert"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Event Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write something about the event..."
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition duration-300"
          >
            🎉 Create Event
          </button>
        </form>
      </div>
    </div>
  );
}
