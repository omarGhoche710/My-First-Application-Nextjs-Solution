import { speakers } from "@/data/speakers";
import { talks } from "@/data/talks";
import Link from "next/link";

const page = async ({ params }: { params: Promise<{ username: string }> }) => {
  const { username } = await params;
  const speaker = speakers.find((s) => s.username === username);

  if (!speaker) {
    return (
      <section>
        <h1 className="text-3xl font-bold">Speaker not found</h1>
      </section>
    );
  }

  const speakerTalks = talks.filter((t) => t.username === username);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{speaker.name}</h1>
        <p className="text-lg text-gray-600">{speaker.title}</p>
        <p className="text-gray-500">{speaker.bio}</p>
      </div>

      {speakerTalks.length > 0 ? (
        <div className="space-y-3">
          <h2 className="text-2xl font-bold">Talks</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {speakerTalks.map((t) => (
              <div
                key={t.id}
                className="border border-gray-300 rounded-lg space-y-4 p-4"
              >
                <h3 className="text-xl font-semibold">{t.title}</h3>
                <Link
                  href={`/speakers/${username}/talks/${t.slug}`}
                  className="text-cyan-500 hover:underline transition duration-300"
                >
                  View talk details
                </Link>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-bold">No talks available</h2>
        </div>
      )}
    </section>
  );
};

export default page;
