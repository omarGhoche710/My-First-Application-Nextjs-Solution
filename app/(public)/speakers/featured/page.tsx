import SpeakerCard from "@/components/Speaker-card";
import { speakers } from "@/data/speakers";

const page = () => {
  const featuredSpeakers = speakers.slice(0, 2);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Featured Speakers</h1>
        <p className="text-gray-500">
          A selection of our most popular speakers.
        </p>
      </div>

      <div className="space-y-4">
        {featuredSpeakers.map((s) => (
          <SpeakerCard
            key={s.id}
            name={s.name}
            title={s.title}
            bio={s.bio}
            username={s.username}
          />
        ))}
      </div>
    </section>
  );
};

export default page;
