import { findGoLink } from "@/lib/go-links";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;
  const destination = findGoLink(slug.join("/"));
  if (!destination) return new Response("Not found", { status: 404 });
  // 307 is temporary: browsers must not cache a destination we may change.
  return Response.redirect(destination, 307);
}
