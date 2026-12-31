import Footer from "@/components/Footer";
import FilteredProjects from "@/components/FilteredProjects";

export default function Home() {
  return (
    <main className="min-w-0">
      <section className="rounded-xl bg-surface-container-low p-5 md:p-8">
        <FilteredProjects />
      </section>
      <Footer />
    </main>
  );
}
