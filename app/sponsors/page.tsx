import {
  hardwarePartnership,
  sponsorCategories,
  sponsorsPortfolioGroups,
  sponsorsUrl,
  visibleSponsors,
} from "../content";
import {
  BulletList,
  Card,
  PrimaryLink,
  SecondaryExternalLink,
  SecondaryLink,
  Section,
  SiteShell,
} from "../components";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata(
  "/sponsors",
  "Technology Partnerships — Ján Ďuriš",
  "Explore technology partnerships, independent technical evaluations, QA automation, release engineering and open-source collaboration with Ján Ďuriš."
);

/* This page is statically generated; without a revalidate window a sponsor's
   recognitionStart/recognitionEnd would only be re-checked on the next deploy.
   Re-check daily so recognition windows stay accurate without a full redeploy. */
export const revalidate = 86400;

export default function SponsorsPage() {
  const visible = visibleSponsors();

  return (
    <SiteShell>
      <section>
        <div className="mx-auto w-full max-w-page px-5 pb-6 pt-14 sm:px-8 lg:px-12 2xl:px-16 min-[1920px]:px-24 sm:pt-20">
          <h1 className="max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Technology Partnerships
          </h1>
          <p className="mt-4 max-w-prose text-lg text-body">
            I am open to working with technology companies on practical QA automation, release engineering,
            developer tooling and independent technical evaluations.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryLink href="/contact">Discuss a partnership</PrimaryLink>
            <SecondaryLink href="#open-source">Explore open-source projects</SecondaryLink>
          </div>
        </div>
      </section>

      <Section
        id="hardware-partners"
        title="Collaboration opportunities"
        lead={hardwarePartnership.intro}
      >
        <BulletList items={hardwarePartnership.opportunities} />
        <p className="mt-6 text-[0.95rem] text-muted">{hardwarePartnership.disclaimer}</p>
      </Section>

      <Section
        id="open-source"
        title="Featured open-source portfolio"
        lead="Public repositories under github.com/JankoD84, grouped by focus."
      >
        <div className="space-y-10">
          {sponsorsPortfolioGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
              <ul className="mt-3 border-t border-line">
                {group.repos.map((repo) => (
                  <li
                    key={repo.name}
                    className="grid gap-1.5 border-b border-line py-4 md:grid-cols-[15rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
                  >
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                    >
                      {repo.name}
                    </a>
                    <p className="text-body">{repo.description}</p>
                    <p className="text-[0.85rem] text-muted md:text-right">{repo.tags.join(", ")}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="sponsorship-options"
        title="Support open-source development"
        lead="GitHub Sponsors is an optional way to support ongoing maintenance, documentation, tests and new open-source tooling. Current sponsorship options are listed on GitHub."
      >
        <SecondaryExternalLink href={sponsorsUrl}>GitHub Sponsors</SecondaryExternalLink>
      </Section>

      {visible.length > 0 ? (
        <section className="border-y border-line bg-surface">
          <Section
            id="sponsors"
            title="Sponsor recognition"
            lead="Only sponsors who gave explicit consent to be named are listed."
          >
            <div className="space-y-8">
              {sponsorCategories.map((category) => {
                const categorySponsors = visible.filter((sponsor) => sponsor.category === category);
                if (categorySponsors.length === 0) return null;
                return (
                  <div key={category}>
                    <h3 className="text-lg font-semibold text-ink">{category}</h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {categorySponsors.map((sponsor) => (
                        <Card key={sponsor.name} className="p-4">
                          {sponsor.websiteUrl ? (
                            <a
                              href={sponsor.websiteUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                            >
                              {sponsor.name}
                            </a>
                          ) : (
                            <span className="font-medium text-ink">{sponsor.name}</span>
                          )}
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>
        </section>
      ) : null}
    </SiteShell>
  );
}
