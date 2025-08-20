import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-6">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-6">Page Not Found</p>
        <Link
          to="/"
          className="text-white bg-red-500 px-6 py-2 rounded hover:bg-red-600"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}
