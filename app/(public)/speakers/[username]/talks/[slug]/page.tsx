import { speakers } from "@/data/speakers";
import { talks } from "@/data/talks";

const page = async ({
  params,
}: {
  params: Promise<{
    username: string;
    slug: string;
  }>;
}) => {
  const { username, slug } = await params;
  const speaker = speakers.find((s) => s.username === username);
  const speakerTalk = talks.find((t) => t.slug === slug);

  if (!speaker) {
    return (
      <section>
        <h1 className="text-3xl font-bold">Speaker not found</h1>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      {/* Speaker Info */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold">{speaker.name}</h1>
        <p className="text-gray-500">{speaker.title}</p>
      </div>

      {/* Talk */}
      {speakerTalk ? (
        <div className="border border-gray-300 rounded-lg p-4 space-y-2">
          <h2 className="text-2xl font-semibold">{speakerTalk.title}</h2>

          <p className="text-gray-600">{speakerTalk.content}</p>
        </div>
      ) : (
        <div className="border rounded-lg p-4 bg-gray-50">
          <h2 className="text-lg font-semibold">No talk available</h2>
        </div>
      )}
    </section>
  );
};

export default page;
