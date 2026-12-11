import {
  fundingProviders,
  hardwareCampaign,
  hardwareFundingProgress,
  hardwarePartnership,
  koFiUrl,
  sponsorCategories,
  sponsorCountGoal,
  sponsorsPortfolioGroups,
  sponsorsUrl,
  sponsorshipTiers,
  visibleSponsors,
} from "../content";
import {
  BulletList,
  Card,
  FundingMeter,
  PrimaryExternalLink,
  Section,
  SecondaryExternalLink,
  SecondaryLink,
  SiteShell,
} from "../components";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata(
  "/sponsors",
  "Sponsors — Ján Ďuriš",
  "Support independent open-source QA automation, release engineering and AI-agent tooling by Ján Ďuriš through GitHub Sponsors or Ko-fi, including a hardware funding campaign."
);

/* This page is statically generated; without a revalidate window a sponsor's
   recognitionStart/recognitionEnd would only be re-checked on the next deploy.
   Re-check daily so recognition windows stay accurate without a full redeploy. */
export const revalidate = 86400;

export default function SponsorsPage() {
  const fundingProgress = hardwareFundingProgress(hardwareCampaign);
  const visible = visibleSponsors();

  return (
    <SiteShell>
      <section>
        <div className="mx-auto w-full max-w-page px-5 pb-6 pt-14 sm:px-8 lg:px-12 2xl:px-16 min-[1920px]:px-24 sm:pt-20">
          <h1 className="max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Support Independent Development
          </h1>
          <p className="mt-4 max-w-prose text-lg text-body">
            Help me build reliable open-source tools, advance software quality engineering, and create practical
            solutions for the developer community.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryExternalLink href={sponsorsUrl}>Become a Sponsor</PrimaryExternalLink>
            {koFiUrl ? <SecondaryExternalLink href={koFiUrl}>Support on Ko-fi</SecondaryExternalLink> : null}
            <SecondaryLink href="#open-source">Explore My Open Source Projects</SecondaryLink>
          </div>
        </div>
      </section>

      <Section
        id="hardware"
        title={hardwareCampaign.title}
        lead={`Minimum goal: ${hardwareCampaign.currency} ${hardwareCampaign.milestones[0].amount.toLocaleString("en-US")}. Optimal configuration: ${hardwareCampaign.currency} ${hardwareCampaign.target.toLocaleString("en-US")}.`}
      >
        <h3 className="text-lg font-semibold text-ink">Funding milestones</h3>
        <ol className="mt-3 grid gap-4 md:grid-cols-2">
          {hardwareCampaign.milestones.map((milestone, index) => (
            <li key={milestone.amount} className="rounded-xl border border-line bg-surface p-6">
              <p className="text-[0.85rem] font-medium uppercase tracking-wide text-muted">Milestone {index + 1}</p>
              <p className="mt-1 text-2xl font-semibold text-ink">
                {hardwareCampaign.currency} {milestone.amount.toLocaleString("en-US")}
              </p>
              <p className="mt-1 font-medium text-ink">{milestone.title}</p>
              <p className="mt-2 text-body">{milestone.description}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-8 text-lg font-semibold text-ink">What it&apos;s for</h3>
        <BulletList items={hardwareCampaign.purpose} />

        <h3 className="mt-8 text-lg font-semibold text-ink">Preferred equipment specifications</h3>
        <p className="mt-1 text-[0.95rem] text-muted">Preferred specifications, not mandatory purchasing requirements.</p>
        <BulletList items={hardwareCampaign.preferredSpecs} />

        <h3 className="mt-8 text-lg font-semibold text-ink">Funding progress</h3>
        <div className="mt-3 max-w-xl">
          <FundingMeter
            target={hardwareCampaign.target}
            currency={hardwareCampaign.currency}
            state={fundingProgress.state}
            percent={fundingProgress.percent}
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {koFiUrl ? (
            <PrimaryExternalLink href={koFiUrl}>Fund the laptop on Ko-fi</PrimaryExternalLink>
          ) : null}
          {koFiUrl ? (
            <SecondaryExternalLink href={sponsorsUrl}>One-time via GitHub Sponsors</SecondaryExternalLink>
          ) : (
            <PrimaryExternalLink href={sponsorsUrl}>Fund the workstation (one-time)</PrimaryExternalLink>
          )}
        </div>
      </Section>

      <Section
        id="sponsorship-options"
        title="Sponsorship options"
        lead="GitHub Sponsors remains the authoritative source for current tiers, pricing and benefits."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {sponsorshipTiers.map((tier) => (
            <article key={tier.title} className="rounded-xl border border-line bg-surface p-6 sm:p-7">
              <h3 className="text-xl font-semibold text-ink">{tier.title}</h3>
              <p className="mt-1 text-2xl font-semibold text-ink">{tier.price}</p>
              <p className="mt-3 text-body">{tier.focus}</p>
              <div className="mt-6">
                <PrimaryExternalLink href={sponsorsUrl}>View on GitHub Sponsors</PrimaryExternalLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[0.95rem] text-muted">
          This page doesn&apos;t duplicate every tier. See the full list, current pricing and benefits on{" "}
          <a
            href={sponsorsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            GitHub Sponsors
          </a>
          .
        </p>
      </Section>

      <section className="border-y border-line bg-surface">
        <Section
          id="providers"
          title="Funding providers"
          lead="GitHub Sponsors and Ko-fi are active today. Other providers are listed for transparency and are not yet functional payment options."
        >
          <ul className="divide-y divide-line border-y border-line">
            {fundingProviders.map((provider) => (
              <li key={provider.name} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="font-medium text-ink">{provider.name}</span>
                {provider.status === "active" && provider.url ? (
                  <a
                    href={provider.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.95rem] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    Active — view on {provider.name}
                  </a>
                ) : (
                  <span className="text-[0.95rem] text-muted">Planned, not yet available</span>
                )}
              </li>
            ))}
          </ul>
        </Section>
      </section>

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

      <section className="border-y border-line bg-surface">
        <Section
          id="sponsors"
          title="Sponsor recognition"
          lead={`Goal: ${sponsorCountGoal.count} ${sponsorCountGoal.label}. This list is updated by hand and only shows sponsors who gave explicit consent to be named.`}
        >
          {visible.length === 0 ? (
            <div className="rounded-lg border border-line bg-paper p-6">
              <p className="text-body">No sponsors are listed yet. You could be the first.</p>
              <div className="mt-4">
                <PrimaryExternalLink href={sponsorsUrl}>Be the first sponsor</PrimaryExternalLink>
              </div>
            </div>
          ) : (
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
          )}
        </Section>
      </section>

      <Section
        id="hardware-partners"
        title="Hardware & technology partnerships"
        lead={hardwarePartnership.intro}
      >
        <BulletList items={hardwarePartnership.opportunities} />
        <p className="mt-6 text-[0.95rem] text-muted">{hardwarePartnership.disclaimer}</p>
        <div className="mt-6">
          <SecondaryLink href="/contact">Contact about a partnership</SecondaryLink>
        </div>
      </Section>
    </SiteShell>
  );
}
