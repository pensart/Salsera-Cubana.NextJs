import type { Metadata } from "next";
import { Button } from "@/components/Elements/Button/Button";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Pagina niet gevonden | Salsera Cubana",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageHeader title="Pagina niet gevonden" />
      <main>
        <LayoutOuterGrid className="my-section">
          <div className="col-start-2 flex flex-col items-center text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-primary-text mb-3">
              Fout 404
            </p>
            <h2 className="font-title font-medium text-2xl md:text-4xl text-white leading-tight mb-4">
              Deze pagina danst ergens anders
            </h2>
            <p className="max-w-prose leading-relaxed mb-10">
              De pagina die je zoekt bestaat niet (meer). Misschien is de link verouderd, of zit er
              een typfout in het adres. Hier vind je verder:
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button url="/" variant="white" className="text-center">
                Home
              </Button>
              <Button url="/danslessen/" variant="white" className="text-center">
                Danslessen
              </Button>
              <Button url="/evenementen/" variant="white" className="text-center">
                Evenementen
              </Button>
            </div>
          </div>
        </LayoutOuterGrid>
      </main>
    </>
  );
}
