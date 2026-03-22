import EventCard from "@/components/Event-card";
import { categories } from "@/data/categories";

const page = () => {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Categories</h1>
        <p className="text-gray-500">Explore all available categories</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((category) => (
          <EventCard
            key={category.id}
            name={category.name}
            slug={category.slug}
            description={category.description}
          />
        ))}
      </div>
    </section>
  );
};

export default page;
