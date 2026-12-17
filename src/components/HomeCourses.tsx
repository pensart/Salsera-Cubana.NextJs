import Image from "next/image";
import { Button } from "@/components/Elements/Button/Button";
import imgWide from "@/assets/images/home/alvaro-palacios-4WIYskwKAV0-unsplash.png";

const highlights = [
  {
    label: "Salsa Cubana:",
    title: "Dansen als in Havana",
    body: "Salsa Cubana, ook wel Casino genoemd, is speels, energiek en draait om de connectie met je partner. Je leert de Clave herkennen, leiden en volgen, en bouwt stap voor stap aan figuren en draaien. Er zijn reeksen van 10 weken voor beginners en halfgevorderden, op maandag in Genk en op donderdag of vrijdag in Zonhoven.",
  },
  {
    label: "Salsa Suelta:",
    title: "Solo op het ritme",
    body: "Bij Salsa Suelta dans je zonder partner. Je werkt aan voetenwerk, ritme en styling met typisch Cubaanse pasjes en bewegingen van je hele lichaam. Zo voel je je zekerder en vrijer op de dansvloer, en dat merk je meteen wanneer je weer met een partner danst. Elke vrijdag om 21:00 in Zonhoven, in een reeks van 10 weken.",
  },
  {
    label: "Bachata:",
    title: "Zacht, ritmisch en sensueel",
    body: "Bachata komt uit de Dominicaanse Republiek: een warme, romantische dans op een herkenbaar ritme. Je leert de basispas, de connectie met je partner en je eerste figuren. Kies voor Beginners op donderdag in Zonhoven of Beginners Plus op maandag in Genk. De reeks van 8 weken start op 18 januari in Genk en op 21 januari in Zonhoven.",
  },
];

export default function HomeCourses() {
  return (
    <div className="bg-black px-page">
      <div className="max-w-7xl py-section mx-auto">
        <div className="grid xl:grid-cols-2 gap-grid mb-10 md:mb-16">
          <div className="flex flex-col justify-between">
            <h2 className="text-3xl md:text-5xl leading-tight text-primary-text font-title font-medium mb-3">
              Kies jouw stijl: <br />
              <span className="text-white italic font-normal">Salsa &amp; Bachata</span>
            </h2>
            <Button url="/danslessen/" variant="white" className="self-start text-center">
              Danslessen meer info
            </Button>
          </div>
          <div className="flex flex-col rte leading-normal">
            <h3 className="h2">
              Wat kun je verwachten?
            </h3>
            <p className="not-last:mb-4">
              Bij Salsera Cubana dans je met Tamara Colombat, in Genk en
              Zonhoven. Kies voor Salsa Cubana, Salsa Suelta of Bachata, of
              combineer ze gerust.
            </p>
            <p className="mt-auto not-last:mb-4">
              Droom je ervan om soepel over de dansvloer te bewegen, maar heb je
              nog nooit een dansschoen aangeraakt? Geen zorgen! In onze lessen
              staat plezier voorop en groei je stap voor stap, of je nu als
              beginner start of al wat ervaring hebt.
            </p>
          </div>
        </div>
        <div className="rte grid lg:grid-cols-2 xl:grid-cols-3 gap-grid mb-10 md:mb-16">
          {highlights.map((highlight) => (
            <div
              key={highlight.label}
              className="flex flex-col justify-between border-l border-primary pl-5"
            >
              <div className="flex flex-col mb-5">
                <div className="flex flex-col">
                  <h3 className="h2">
                      {highlight.label}
                    <span className="block text-white font-normal italic">
                    {highlight.title}
                    </span>{" "}
                  </h3>
                  <div className="prose leading-normal">
                    <p>{highlight.body}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="xl:col-span-3">
            <Image
              src={imgWide}
              sizes="(min-width: 1280px) 1216px, (min-width: 1024px) 50vw, 100vw"
              alt="Jonge dansers in een smalle straat, in het midden danst een koppel salsa"
            />
            <cite className="text-xs text-neutral-400">
              &copy; Alvaro Palacios
            </cite>
          </div>
        </div>
      </div>
    </div>
  );
}
