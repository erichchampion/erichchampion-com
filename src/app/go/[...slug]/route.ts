import { findGoLink } from "@/lib/go-links";

// Route handlers can't render the site layout, so this page is self-contained.
const notFoundPage = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Link not found | Erich Champion</title>
<style>
  :root { color-scheme: light dark; }
  body { font-family: system-ui, sans-serif; text-align: center; padding: 4rem 1rem; }
</style>
</head>
<body>
<h1>Link not found</h1>
<p>This short link doesn&#39;t exist or has been retired.</p>
<p><a href="/">Go to the home page</a></p>
</body>
</html>`;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;
  const destination = findGoLink(slug.join("/"));
  if (!destination) {
    return new Response(notFoundPage, {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  // 307 is temporary: browsers must not cache a destination we may change.
  return Response.redirect(destination, 307);
}
