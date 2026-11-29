import { Chip } from "@heroui/react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import { StickyHeading } from "@/components/StickyHeading";
import { activities, type Activity } from "@/config/activities";
import { getProject, projectHref } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Activities",
};

/*
 * Hackathons, game jams and other events from src/config/activities.ts,
 * grouped by year, newest first.
 */
export default function ActivitiesPage() {
  return (
    <div className="flex flex-col gap-10">
      <StickyHeading className="text-[2rem] leading-none font-bold text-accent">Activities</StickyHeading>
      <p className="-mt-7 leading-relaxed text-pretty">
        Hackathons, game jams and other events I&rsquo;ve joined along the way.
      </p>

      {activities.map(({ year, items }) => {
        const id = `activities-${year}`;
        return (
          <section key={year} aria-labelledby={id} className="flex flex-col gap-4">
            <h2 id={id} className="text-xl font-bold sm:text-2xl">
              {year}
            </h2>
            <ul className="flex flex-col divide-y divide-block border border-block bg-surface">
              {items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:px-5"
                >
                  <div className="flex min-w-0 flex-col gap-0.5">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start font-medium text-pretty hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-focus"
                      >
                        {item.name}
                        <FaArrowUpRightFromSquare aria-hidden className="ms-1.5 inline size-3 align-baseline text-muted" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="font-medium text-pretty">{item.name}</span>
                    )}
                    {item.date && <span className="text-sm text-muted">{item.date}</span>}
                    {(item.project || item.team) && (
                      <dl className="mt-1 flex flex-col gap-0.5 text-sm">
                        {item.project && (
                          <div className="flex gap-1.5">
                            <dt className="shrink-0 text-muted">Product</dt>
                            <dd>
                              <ProductLink item={item} slug={item.project} />
                            </dd>
                          </div>
                        )}
                        {item.team && (
                          <div className="flex gap-1.5">
                            <dt className="shrink-0 text-muted">Team</dt>
                            <dd className="text-pretty">&ldquo;{item.team}&rdquo;</dd>
                          </div>
                        )}
                      </dl>
                    )}
                  </div>
                  {item.note && (
                    <Chip size="sm" variant="soft" color="accent" className="shrink-0 self-start sm:self-auto">
                      {item.note}
                    </Chip>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/** The product's name, linking to its page here (or its own site, if it has one). */
function ProductLink({ item, slug }: { item: Activity; slug: string }) {
  const project = getProject(slug);
  if (!project) {
    throw new Error(`Activity "${item.name}" names project "${slug}", which is not in public/projects.json.`);
  }
  const { href, external } = projectHref(project);
  const className =
    "font-medium text-accent underline underline-offset-2 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-focus";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {project.name}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={className}>
      {project.name}
    </Link>
  );
}
