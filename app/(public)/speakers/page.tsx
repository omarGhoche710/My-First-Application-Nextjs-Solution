import React from "react";
import { speakers } from "@/data/speakers";
import SpeakerCard from "@/components/Speaker-card";
import Link from "next/link";

const page = () => {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Speakers</h1>
        <p className="text-gray-500">
          Meet the speakers sharing knowledge and insights.
        </p>
      </div>

      <div className="space-y-4">
        {speakers.map((speaker) => (
          <SpeakerCard
            key={speaker.id}
            username={speaker.username}
            name={speaker.name}
            title={speaker.title}
            bio={speaker.bio}
          />
        ))}
      </div>

      <div className="pt-4">
        <Link
          href="/speakers/featured"
          className="text-cyan-600 hover:underline font-medium"
        >
          View Featured Speakers →
        </Link>
      </div>
    </section>
  );
};

export default page;
