import { Article } from './ApiClient';

export function normalizeUrl(url: string): string {
  let normalized = url.toLowerCase();
  
  // Remove http:// or https://
  normalized = normalized.replace(/^https?:\/\//, '');
  
  // Remove www.
  normalized = normalized.replace(/^www\./, '');
  
  // Remove trailing slash
  if (normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1);
  }
  
  return normalized;
}

export function deduplicateArticles(articles: Article[]): Article[] {
  const seenUrls = new Set<string>();
  const uniqueArticles: Article[] = [];

  for (const article of articles) {
    const normalized = normalizeUrl(article.url);
    if (!seenUrls.has(normalized)) {
      seenUrls.add(normalized);
      uniqueArticles.push(article);
    }
  }

  return uniqueArticles;
}
