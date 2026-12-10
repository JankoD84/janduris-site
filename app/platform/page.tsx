import { Card, PageHeader, PrimaryExternalLink, SiteShell, StatusBadge, TagList } from "../components";
import { platform } from "../content";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("/platform", "Platform & infrastructure — Ján Ďuriš", "Self-hosted platform: Cloudflare Tunnel + Access, Prometheus, Grafana, backups with restore tests, hardened Linux host.");

export default function PlatformPage() {
  return (
    <SiteShell>
      <PageHeader title="Platform & infrastructure" description={platform.intro} />
      <div className="mx-auto w-full max-w-page px-5 pb-16 pt-6 sm:px-8 lg:px-12 2xl:px-16 min-[1920px]:px-24">
        <div className="grid gap-5 md:grid-cols-2">
          {platform.cards.map((card) => (
            <Card key={card.title} className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-ink">{card.title}</h2>
                <StatusBadge label={card.status} />
              </div>
              <p className="mt-3 text-[0.95rem] text-body">{card.text}</p>
              <TagList items={card.tags} />
              <div className="mt-auto pt-4">
                <a href={platform.repoUrl + card.path} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink" aria-label={`View config for ${card.title}`}>
                  View config →
                </a>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <PrimaryExternalLink href={platform.repoUrl}>See the full repository</PrimaryExternalLink>
        </div>
      </div>
    </SiteShell>
  );
}
