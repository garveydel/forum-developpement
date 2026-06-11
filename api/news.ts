import Parser from "rss-parser";
import { VercelRequest, VercelResponse } from "@vercel/node";

const parser = new Parser();

const feeds = [
  "https://feeds.bbci.co.uk/news/world/africa/rss.xml",
  "https://rss.dw.com/xml/rss-fr-all",
  "https://www.france24.com/fr/afrique/rss",
];

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  try {
    const results = await Promise.allSettled(
      feeds.map((url) => parser.parseURL(url))
    );

    results.forEach((result, index) => {
    if (result.status === "rejected") {
        console.error(`Flux indisponible : ${feeds[index]}`);
        console.error(result.reason);
    }
    });

    const validFeeds = results.flatMap((result) =>
    result.status === "fulfilled" ? [result.value] : []
    );

    const articles = validFeeds
  .flatMap((feed) =>
    feed.items.map((item) => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      content: item.contentSnippet,
      source: feed.title,
      image: null,
    }))
  )
  .sort(
    (a, b) =>
      new Date(b.pubDate ?? "").getTime() -
      new Date(a.pubDate ?? "").getTime()
  )
  .slice(0, 100);

    res.status(200).json(articles);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Erreur lors du chargement des flux RSS",
    });
  }
}