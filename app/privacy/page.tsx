import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — Matthew Raya Steinbeiss",
  description: "How matthewsteinbeiss.com handles your data and advertising cookies.",
  alternates: { canonical: "https://matthewsteinbeiss.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <div className="max-w-2xl space-y-6 text-muted">
        <h1 className="mb-6 font-serif text-4xl italic text-foreground">
          Privacy
        </h1>
        <p>Effective date: December 28, 2026</p>
        <p>
          matthewsteinbeiss.com is a personal portfolio. It has no user
          accounts and no forms, and I don&apos;t collect your name or email
          unless you choose to email me.
        </p>
        <h2 className="pt-4 font-serif text-2xl italic text-foreground">
          Advertising and cookies
        </h2>
        <p>
          This site uses Google AdSense to show ads. Google, as a third-party
          vendor, uses cookies to serve ads based on your prior visits to this
          site and other websites. Google&apos;s advertising cookies let Google
          and its partners show you ads based on those visits.
        </p>
        <p>
          Other third-party vendors and ad networks may also use cookies to
          serve ads on this site.
        </p>
        <p>
          You can opt out of personalized advertising from Google at{" "}
          <a
            href="https://adssettings.google.com"
            className="text-accent underline-offset-4 hover:underline"
          >
            Google Ads Settings
          </a>
          . You can opt out of some other vendors&apos; cookies for personalized
          ads at{" "}
          <a
            href="https://www.aboutads.info/choices/"
            className="text-accent underline-offset-4 hover:underline"
          >
            aboutads.info
          </a>
          . You can also block or delete cookies in your browser settings.
        </p>
        <h2 className="pt-4 font-serif text-2xl italic text-foreground">
          Hosting
        </h2>
        <p>
          Like most websites, the hosting provider may keep standard server
          logs, such as IP addresses and the pages requested, for security and
          reliability.
        </p>
        <h2 className="pt-4 font-serif text-2xl italic text-foreground">
          Questions
        </h2>
        <p>
          Email{" "}
          <a
            href="mailto:steinbeiss@gmail.com"
            className="text-accent underline-offset-4 hover:underline"
          >
            steinbeiss@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
