import { createFileRoute, getRouteApi, notFound } from '@tanstack/react-router';
import { EntryContent } from '@kookee/react/entry';
import { EntryForms } from '@kookee/react/forms';
import { getPage } from '../lib/kookee';
import { getPath } from '../lib/paths';
import { entryHead, siteFrom } from '../lib/seo';

const rootRoute = getRouteApi('__root__');

export const Route = createFileRoute('/$slug')({
  loader: async ({ params }) => {
    const page = await getPage({ data: { slug: params.slug } });
    if (!page || !getPath(page)) throw notFound();
    return page;
  },
  head: ({ loaderData, matches }) => entryHead(loaderData, siteFrom(matches)),
  component: KookeePage,
});

function KookeePage() {
  const { apiKey } = rootRoute.useLoaderData();
  const page = Route.useLoaderData();

  return (
    <div className="site-container site-narrow">
      <article className="site-article">
        <h1 className="site-title">{page.title}</h1>
        <EntryForms config={apiKey ? { apiKey } : null} locale={page.locale}>
          <EntryContent entry={page} className="kookee-typography" />
        </EntryForms>
      </article>
    </div>
  );
}
