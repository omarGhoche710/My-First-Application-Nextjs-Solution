import { categories } from "@/data/categories";

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return (
      <section>
        <h1 className="text-3xl font-bold">Category Not Found</h1>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">{category.name}</h1>
      <p className="text-gray-500">{category.description}</p>
      <p className="text-lg font-semibold">Attendees: {category.attendees}</p>
    </section>
  );
};

export default page;
