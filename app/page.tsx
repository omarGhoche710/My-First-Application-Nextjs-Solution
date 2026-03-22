import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <section className="space-y-4">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold">Welcome to Tech Events Platform</h1>
        <p className="text-gray-500 max-w-2xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
          labore alias obcaecati sequi error impedit voluptate dolorem illum
          explicabo fuga atque autem fugiat saepe veniam ipsum officia quaerat,
          aperiam assumenda?
        </p>
      </div>

      <div className="space-x-3">
        <Link
          className="inline-block border border-cyan-300 bg-white px-4 py-2 rounded-lg hover:bg-cyan-50 hover:scale-105 transition duration-300"
          href={"/categories"}
        >
          Explore Categories
        </Link>
        <Link
          className="inline-block border border-cyan-300 bg-white px-4 py-2 rounded-lg hover:bg-cyan-50 hover:scale-105 transition duration-300"
          href={"/speakers"}
        >
          View Speakers
        </Link>
      </div>
    </section>
  );
};

export default page;
