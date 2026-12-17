import { cacheLife } from "next/cache";
import InstallApp from "@/components/InstallApp";

export default async function LayoutFooter() {
  "use cache";
  cacheLife("days");

  return (
    <div className="bg-black pt-4 lg:pt-12 xl:pt-20 pb-4 px-page">
      <div className="flex flex-col items-center gap-4 max-w-7xl mx-auto">
        <InstallApp />
        <div className="text-neutral-500">
          <small>&copy; {new Date().getFullYear()} - Tamara Colombat</small>
        </div>
      </div>
    </div>
  );
}
