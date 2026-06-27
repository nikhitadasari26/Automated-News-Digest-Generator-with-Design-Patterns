export interface Article {
  title: string;
  url: string;
  source: string;
}

export class ApiClient {
  private apiKey: string;
  private baseUrl: string = 'https://gnews.io/api/v4/top-headlines';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  public async fetchNewsForCategory(category: string): Promise<Article[]> {
    const url = `${this.baseUrl}?category=${category}&apikey=${this.apiKey}&lang=en`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (!data.articles) {
        return [];
      }

      return data.articles.map((item: any) => ({
        title: item.title,
        url: item.url,
        source: item.source?.name || 'Unknown'
      }));
    } catch (error) {
      console.error(`Failed to fetch news for category ${category}:`, error);
      return [];
    }
  }
}
