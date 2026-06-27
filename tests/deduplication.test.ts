import { deduplicateArticles } from '../src/deduplicator';
import { Article } from '../src/ApiClient';

describe('Deduplication Logic', () => {
  it('should remove articles with duplicate URLs', () => {
    const articles: Article[] = [
      { title: 'Article 1', url: 'http://example.com', source: 'Source A' },
      { title: 'Article 1 Duplicate', url: 'https://www.example.com/', source: 'Source B' },
      { title: 'Article 2', url: 'https://test.com/news', source: 'Source A' },
    ];

    const unique = deduplicateArticles(articles);

    expect(unique.length).toBe(2);
    expect(unique[0].title).toBe('Article 1');
    expect(unique[1].title).toBe('Article 2');
  });
});
