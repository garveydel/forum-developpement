import { useEffect, useState } from "react";
import { getLatestNews } from "../services/newsService";
import type { NewsArticle } from "../services/newsService";

export function useNews() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const data = await getLatestNews();
        setNews(data);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return {
    news,
    loading,
  };
}