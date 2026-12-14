import { cacheLife } from "next/cache";

export default async function LayoutFooter() {
  "use cache";
  cacheLife("days");

  return (
    <div className="bg-black pt-4 lg:pt-12 xl:pt-20 pb-4 px-page">
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <div className="text-neutral-500">
          <small>&copy; {new Date().getFullYear()} - Tamara Colombat</small>
        </div>
      </div>
    </div>
  );
}
