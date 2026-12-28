import type { Metadata } from "next";
import { sites } from "@/components/sites";

export const metadata: Metadata = {
  title: "Projects — Matthew Raya Steinbeiss",
  description:
    "The websites and projects Matthew Raya Steinbeiss makes: Botanical Gesture Lab, Watercolor Birds, Maffer Music and the Seeds of Discontent podcast.",
  alternates: { canonical: "https://matthewsteinbeiss.com/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <div className="max-w-2xl">
        <h1 className="mb-6 font-serif text-4xl italic text-foreground">
          Projects
        </h1>
        <p className="mb-12 text-lg text-foreground">
          Most of what I make ends up on paper, in a speaker or on a shelf.
          Some of it ends up on the web. These are the sites I build and run,
          each one a tool or a resource I wanted for my own practice first.
        </p>

        <div className="space-y-12 text-muted">
          <section>
            <h2 className="mb-3 font-serif text-2xl italic text-foreground">
              <a href={sites[0].url} className="hover:text-accent">
                Botanical Gesture Lab
              </a>
            </h2>
            <p className="mb-3">
              Botanical illustration rewards slow looking, but a daily practice
              needs a fresh subject every day. Botanical Gesture Lab pulls real
              plant observations from iNaturalist near you and gives you one
              specimen at a time, with its common and Latin names, a focus
              prompt and a 2, 5 or 10 minute timer.
            </p>
            <p>
              The site also has guides on flower anatomy, leaf shapes and
              venation, measuring a specimen, composing a botanical plate and
              choosing between graphite, colored pencil, watercolor and ink.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl italic text-foreground">
              <a href={sites[1].url} className="hover:text-accent">
                Watercolor Birds
              </a>
            </h2>
            <p className="mb-3">
              The bird version of the same idea. Watercolor Birds suggests a
              native bird to paint from recent eBird sightings in your area or
              anywhere in the world, then walks you through four timed studies:
              gesture, form, detail and a full study.
            </p>
            <p>
              A color advisor suggests a starting palette for your paints, and
              the guides cover feather texture, white birds, owls, waterfowl,
              beaks, eyes and fixing mistakes.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl italic text-foreground">
              <a href={sites[2].url} className="hover:text-accent">
                Maffer Music
              </a>
            </h2>
            <p>
              I&apos;ve been playing music since I was eleven, and a lot of it
              has passed through minidisc decks and modular synthesizers. Maffer
              Music collects practical guides on both: recording to minidisc,
              ATRAC formats, deck repair, Eurorack power, sequencing, patching
              and building a first system.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-serif text-2xl italic text-foreground">
              <a href={sites[3].url} className="hover:text-accent">
                Seeds of Discontent
              </a>
            </h2>
            <p>
              A podcast I record in Denver with my co-host Sunshine. Each
              episode follows one plant through history, looking at how it was
              used as a tool of control and a symbol of resistance. Episode 1,
              Prepare to Dye, is about woad, indigo and the Bengal Indigo
              Revolt of 1859.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
