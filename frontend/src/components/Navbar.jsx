import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="px-6 py-3 shadow-md bg-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {}
        <a href="https://simfan.id" className="flex items-center">
          <img
            src="https://simfan.id/_next/image?url=%2Fsimfan.png&w=256&q=75"
            className="h-12"
            alt="Simfan"
          />
        </a>

        {}
        <div className="flex space-x-6 text-gray-700 font-medium">
          <Link to="/dashboard" className="hover:text-blue-600">
            Transactions
          </Link>
          <Link to="/create" className="hover:text-blue-600">
            Create
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
