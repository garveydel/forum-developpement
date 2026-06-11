export interface NewsArticle {
  title?: string;
  link?: string;
  pubDate?: string;
  content?: string;
  image?: string | null;
}

export async function getLatestNews() {
  const response = await fetch("/api/news");

  if (!response.ok) {
    throw new Error("Erreur de chargement");
  }

  return response.json() as Promise<NewsArticle[]>;
}