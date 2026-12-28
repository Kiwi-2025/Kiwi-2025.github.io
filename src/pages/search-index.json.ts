import type { APIRoute } from "astro";
import { entryUrl, formatDate, getAllEntries } from "@/lib/blog";

export const GET: APIRoute = async () => {
  const entries = await getAllEntries();

  return new Response(JSON.stringify({
    posts: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description ?? "",
      tags: entry.data.tags,
      dateLabel: formatDate(entry.data.date),
      href: entryUrl(entry)
    }))
  }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    }
  });
};
