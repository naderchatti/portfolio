import { buildSearchIndex } from '@/lib/search/build-index';

export const dynamic = 'force-static';

/** Site search documents, loaded by the command menu on first open. */
export async function GET() {
  return Response.json(await buildSearchIndex('fr'));
}
