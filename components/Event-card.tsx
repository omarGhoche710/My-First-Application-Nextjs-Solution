import Link from "next/link";
import React from "react";

type EventCardProps = {
  name: string;
  description: string;
  slug: string;
};

const EventCard = ({ name, description, slug }: EventCardProps) => {
  return (
    <div className="border border-gray-300 rounded-lg space-y-4 p-4">
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="text-gray-500">{description}</p>
      <Link
        href={`/categories/${slug}`}
        className="text-cyan-500 hover:underline transition duration-300"
      >
        View details
      </Link>
    </div>
  );
};

export default EventCard;
