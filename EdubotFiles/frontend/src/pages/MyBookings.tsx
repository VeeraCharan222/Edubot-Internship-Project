import React from "react";

export default function MyBooking() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-pink-100 p-10">
      <div className="max-w-3xl mx-auto bg-white shadow-md p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center text-pink-600 mb-6">
          My Bookings
        </h2>
        <p className="text-center text-gray-600">
          You don’t have any bookings yet. Once you book a seat for an event,
          it will show up here.
        </p>
      </div>
    </div>
  );
}
