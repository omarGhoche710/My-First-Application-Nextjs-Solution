import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="border-b border-cyan-200 bg-white/80 backdrop-blur">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href={"/"} className="text-xl font-bold">
          Tech Events
        </Link>
        <div className="space-x-4">
          <Link
            href={"/categories"}
            className="text-gray-500 hover:text-gray-700"
          >
            Categories
          </Link>
          <Link
            href={"/speakers"}
            className="text-gray-500 hover:text-gray-700"
          >
            Speakers
          </Link>
          <Link href={"/about"} className="text-gray-500 hover:text-gray-700">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
