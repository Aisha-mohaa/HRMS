import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="font-sans">
      {/* HEADER */}
      <header className="bg-white shadow-sm fixed top-0 left-0 w-full z-10">
        <div className="flex justify-between items-center px-6 py-3 max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-blue-600">HRMS</h1>

          <div className="flex gap-4">
            <Link to="/login"><button className="bg-green-600 hover:bg-green-700 text-white rounded-xl px-6 py-2 text-sm shadow">
              Login
            </button></Link>
            <Link to="/register"><button className="bg-gray-400 hover:bg-gray-500 text-white rounded-xl px-6 py-2 text-sm shadow">
              Register
            </button></Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gray-100 pt-40 pb-20 px-10 md:px-24 min-h-[70vh]">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">Welcome to Our Company</h1>
        <p className="text-gray-700 leading-relaxed text-lg max-w-xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque amet ad
          voluptas aut? Possimus unde dolores vero, repellendus nesciunt facere.
        </p>

        <div className="flex gap-6 pt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-2 text-sm shadow-md">
            Explore Jobs
          </button>
          <button className="bg-red-500 hover:bg-red-600 text-white rounded-lg px-6 py-2 text-sm shadow-md">
            Learn More
          </button>
        </div>
      </section>

      <section className="flex justify-center gap-10 flex-wrap py-20 px-4">
        {["Easy Application", "Get Job", "Fast Approval"].map((title, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md w-64 h-64 p-6 hover:shadow-lg transition"
          >
            <h1 className="text-xl font-semibold mb-2 text-gray-800">{title}</h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem,
              nobis?
            </p>
          </div>
        ))}
      </section>

      <section className="text-center py-10 bg-gray-50">
        <h1 className="text-xl font-bold text-gray-800 mb-2">
          Join our company and apply now!
        </h1>
        <p className="text-gray-600 max-w-md mx-auto mb-4">
          We are always searching for talented and passionate individuals. Start
          your journey with us today.
        </p>
        <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-8 py-2 text-sm shadow-md">
          Apply Now
        </button>
        
      </section>
    
    </div>
  );
}
