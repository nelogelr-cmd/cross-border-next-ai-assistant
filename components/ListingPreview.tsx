import type { ListingResult } from "@/lib/types";

export function ListingPreview({ listing }: { listing: ListingResult }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <article className="panel p-5 lg:col-span-2">
        <p className="label">Title</p>
        <h3 className="mt-3 text-xl font-bold leading-8 text-ink">{listing.title}</h3>
      </article>

      <article className="panel p-5">
        <p className="label">Bullet Points</p>
        <ul className="mt-3 grid gap-3 pl-5 text-sm leading-7 text-muted">
          {listing.bullets.map((bullet) => (
            <li key={bullet} className="list-disc">
              {bullet}
            </li>
          ))}
        </ul>
      </article>

      <article className="panel p-5">
        <p className="label">Product Description</p>
        <p className="mt-3 text-sm leading-7 text-muted">{listing.description}</p>
      </article>

      <article className="panel p-5">
        <p className="label">Search Keywords</p>
        <p className="mt-3 text-sm leading-7 text-muted">{listing.keywords}</p>
      </article>

      <article className="panel p-5">
        <p className="label">Ad Copy</p>
        <p className="mt-3 text-lg font-semibold leading-8 text-brand">{listing.adCopy}</p>
      </article>
    </div>
  );
}
