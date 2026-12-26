import { findGoLink } from "@/lib/go-links";

// Route handlers can't render the site layout, so this page is self-contained.
const notFoundPage = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Link not found | Erich Champion</title>
<style>
  /* Solarized colours, copied from globals.css. */
  :root { color-scheme: light dark; --bg: #fdf6e3; --fg: #657b83; --accent: #268bd2; }
  @media (prefers-color-scheme: dark) {
    :root { --bg: #002b36; --fg: #eee8d5; --accent: #2aa198; }
  }
  body { background: var(--bg); color: var(--fg); font-family: system-ui, sans-serif; text-align: center; padding: 4rem 1rem; }
  a { color: var(--accent); }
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
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug } = await params;
  const destination = findGoLink(slug?.join("/") ?? "");
  if (!destination) {
    return new Response(notFoundPage, {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  // 307 is temporary: browsers must not cache a destination we may change.
  return Response.redirect(destination, 307);
}
