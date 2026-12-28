import Link from "next/link";
import { sites } from "@/components/sites";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-muted">
        <p className="mb-3">More from Matthew Raya Steinbeiss</p>
        <ul className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {sites.map(({ name, url }) => (
            <li key={url}>
              <a
                href={url}
                className="transition-colors hover:text-accent"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
        <p>
          © {new Date().getFullYear()} Matthew Raya Steinbeiss ·{" "}
          <Link href="/privacy" className="transition-colors hover:text-accent">
            Privacy
          </Link>
        </p>
      </div>
    </footer>
  );
}
