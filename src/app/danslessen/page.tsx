import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getLessonSchedule, lessonDayOf } from "@/lib/lessons";
import { pageMetadata } from "@/lib/metadata";
import {
  DanceClassDates,
  type DanceClassDatesMonthProps,
} from "@/components/Sections/DanceClassDates";

export const metadata: Metadata = pageMetadata({
  title: "Lessen",
  path: "/danslessen/",
  description:
    "Salsa Cubana, Salsa Suelta en Bachata danslessen in Genk en Zonhoven voor beginners en halfgevorderden. Lessen op maandag in Genk, op donderdag en vrijdag in Zonhoven. Herhaal gratis je les op meerdere dagen. Ontdek onze unieke lesmethode met nieuwe figuren en uitgebreide herhaling.",
});

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const weekdayFormatter = new Intl.DateTimeFormat("nl-BE", { weekday: "long" });
const monthTitleFormatter = new Intl.DateTimeFormat("nl-BE", {
  month: "long",
  year: "numeric",
});
const shortMonthFormatter = new Intl.DateTimeFormat("nl-BE", { month: "short" });

/** Groups "YYYY-MM-DD" dates per month into DanceClassDates props. */
function groupDatesByMonth(dates: string[]): DanceClassDatesMonthProps[] {
  const months = new Map<string, DanceClassDatesMonthProps>();

  for (const dateStr of dates) {
    const [year, month, day] = dateStr.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    const info = lessonDayOf(dateStr);
    const monthKey = dateStr.slice(0, 7);

    let group = months.get(monthKey);
    if (!group) {
      group = { title: capitalize(monthTitleFormatter.format(date)), items: [] };
      months.set(monthKey, group);
    }

    group.items.push({
      id: dateStr,
      title: info?.title ?? "Dansles",
      lessons: info?.lessons ?? [],
      date: {
        day,
        weekday: weekdayFormatter.format(date),
        month: capitalize(
          shortMonthFormatter.format(date).replace(".", "").slice(0, 3),
        ),
        year,
      },
      address: info?.address,
      routeUrl: info?.routeUrl,
    });
  }

  return [...months.values()];
}

/** Our teaching concept, shown beside the lesson dates. */
const LESSON_CONCEPT = (
  <>
    <h3 className="text-2xl text-white mb-4 flex flex-col font-title font-medium">
      <span className="mr-2">Haal alles uit je danslessen:</span>
      <span className="inline-block text-primary-text">
        Flexibiliteit &amp; Herhaling
      </span>
    </h3>

    <p className="not-last:mb-4">
      Bij ons staat kwaliteit en dansplezier voorop. Daarom hanteren wij
      een uniek lesconcept waarmee je de Cubaanse Salsa écht onder de
      knie krijgt, op jouw eigen tempo.
    </p>

    <h3 className="text-xl font-title mb-4">
      Nieuwe figuren op maandag
    </h3>

    <p className="not-last:mb-4">
      Elke week starten we de nieuwe lescyclus op{" "}
      <span className="text-primary-text">maandag</span>. Tijdens deze les
      introduceren we een gloednieuw figuur of een nieuwe combinatie. We
      nemen uitgebreid de tijd om de techniek en de &apos;sabor&apos;
      van dit nieuwe figuur aan te leren.
    </p>

    <h3 className="text-xl font-title mb-4">
      Extra oefenen? Herhaal je les op donderdag of vrijdag!
    </h3>

    <p className="not-last:mb-4">
      Heb je de smaak te pakken of wil je die nieuwe draai nog even
      extra oefenen? Dat kan! Op{" "}
      <span className="text-primary-text">donderdag</span> en{" "}
      <span className="text-primary-text">vrijdag</span> geven we in
      Zonhoven exact dezelfde salsales als op maandag in Genk.
    </p>

    <ul className="list-disc space-y-2 pl-4 not-last:mb-4">
      <li>
        <span className="text-primary-text">Geen verplichting:</span> Je
        kiest zelf of je één, twee of drie keer per week komt.
      </li>
      <li>
        <span className="text-primary-text">Geen extra kosten:</span> Je
        betaalt per lessenreeks, dus extra herhalen is een cadeautje van
        ons aan jou!
      </li>
    </ul>

    <h3 className="text-xl font-title mb-4">
      Eerst herhalen, dan verdiepen
    </h3>

    <p className="not-last:mb-4">
      We vallen niet zomaar met de deur in huis. Voordat we aan het
      nieuwe figuur van de week beginnen, herhalen we altijd kort de
      figuren van de voorgaande weken. Zo zorgen we ervoor dat de hele
      reeks fris in je geheugen blijft en je met een zelfverzekerd
      gevoel de dansvloer op gaat.
    </p>
  </>
);

export default async function DanslessenPage() {
  const { upcomingDates } = await getLessonSchedule();

  return (
    <>
      <PageHeader title="Danslessen" />
      <main>
        <DanceClassDates
          intro={{
            kicker: "Lesdagen",
            title: "Lesdagen",
            highlight: "Wanneer dansen we?",
            copy: (
              <>
                <p>
                  Hieronder vind je alle komende lesdagen, per maand. Op maandag
                  dansen we in Genk, op donderdag en vrijdag in Zonhoven. Kies
                  zelf hoe vaak je komt: je les herhalen kost niets extra.
                </p>
                <p>
                  Elke laatste vrijdag van de maand begint de avond met een{" "}
                  <span className="text-primary-text">social</span>: gewoon
                  vrij dansen, gratis inkom voor onze leerlingen. Zin in meer? Bekijk ook onze{" "}
                  <Link
                    href="/evenementen/"
                    className="underline hover:text-primary-text transition-colors"
                  >
                    evenementen
                  </Link>
                  .
                </p>
              </>
            ),
          }}
          months={groupDatesByMonth(upcomingDates)}
          aside={LESSON_CONCEPT}
        />
      </main>
    </>
  );
}
