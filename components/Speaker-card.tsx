import Link from "next/link";
import React from "react";

type SpeakerCardProps = {
  username: string;
  name: string;
  title: string;
  bio: string;
};

const SpeakerCard = ({ username, name, title, bio }: SpeakerCardProps) => {
  return (
    <div className="border border-gray-300 rounded-xl p-4 space-y-2">
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="text-gray-800 font-medium">{title}</p>
      <p className="text-sm text-gray-600">{bio}</p>

      <Link
        href={`/speakers/${username}`}
        className="text-cyan-500 hover:underline transition duration-300"
      >
        View Profile
      </Link>
    </div>
  );
};

export default SpeakerCard;
