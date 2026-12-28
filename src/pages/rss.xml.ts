import rss from "@astrojs/rss";
import { entryUrl, getAllEntries } from "@/lib/blog";
import { site } from "@/site.config";

export async function GET(context: { site?: URL }) {
  const entries = await getAllEntries();

  return rss({
    title: site.title,
    description: site.description,
    site: context.site ?? "https://Kiwi-2025.github.io",
    customData: `<language>${site.lang}</language>`,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: entryUrl(entry),
      categories: entry.data.tags
    }))
  });
}
