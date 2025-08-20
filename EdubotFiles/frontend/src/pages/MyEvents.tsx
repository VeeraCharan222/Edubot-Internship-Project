import React from "react";

export default function MyEvents() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-10">
      <div className="max-w-3xl mx-auto bg-white shadow-md p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
          My Events
        </h2>
        <p className="text-center text-gray-600">
          You haven’t created any events yet. Click on "Create Event" to start hosting.
        </p>
      </div>
    </div>
  );
}
