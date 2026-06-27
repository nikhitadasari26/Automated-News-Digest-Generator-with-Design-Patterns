import * as fs from 'fs';
import * as path from 'path';
import { ConfigService } from './ConfigService';
import { ApiClient, Article } from './ApiClient';
import { deduplicateArticles } from './deduplicator';
import { HTMLBuilder } from './HTMLBuilder';

async function main() {
  console.log('Starting Automated News Digest Generation...');

  // 1. Load Config (Singleton)
  const config = ConfigService.getInstance();
  const categories = config.getCategories();
  const apiKey = config.getApiKey();
  const outputFile = config.getOutputFile();

  if (categories.length !== 5) {
    console.warn(`Warning: Configured with ${categories.length} categories, but 5 are required by specification.`);
  }

  const apiClient = new ApiClient(apiKey);
  let allArticles: (Article & { category: string })[] = [];

  // 2. Fetch data for each category
  for (const category of categories) {
    console.log(`Fetching news for category: ${category}...`);
    const articles = await apiClient.fetchNewsForCategory(category);
    // Tag each article with its category so we can group them later
    const taggedArticles = articles.map(a => ({ ...a, category }));
    allArticles = allArticles.concat(taggedArticles);
  }

  console.log(`Fetched a total of ${allArticles.length} articles.`);

  // 3. Deduplicate
  const uniqueArticles = deduplicateArticles(allArticles) as (Article & { category: string })[];
  console.log(`After deduplication, ${uniqueArticles.length} articles remain.`);

  // Group back by category
  const groupedByCategory: Record<string, Article[]> = {};
  for (const category of categories) {
    groupedByCategory[category] = [];
  }

  for (const article of uniqueArticles) {
    // If we have an article that matches multiple categories, this simple grouping will assign it to the first one it was fetched under.
    if (groupedByCategory[article.category]) {
      groupedByCategory[article.category].push({
        title: article.title,
        url: article.url,
        source: article.source
      });
    }
  }

  // 4. Construct HTML
  console.log('Building HTML output...');
  const builder = new HTMLBuilder();
  builder.addHeader('Daily News Digest');

  for (const category of categories) {
    if (groupedByCategory[category].length > 0) {
      // Use Capitalized category name
      const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);
      builder.addSection(capitalizedCategory, groupedByCategory[category]);
    }
  }

  builder.addFooter();
  const htmlContent = builder.build();

  // 5. Write to output file
  const outputPath = path.resolve(process.cwd(), outputFile);
  const outputDir = path.dirname(outputPath);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(outputPath, htmlContent, 'utf-8');
  console.log(`Process Complete. Digest saved to: ${outputPath}`);
}

main().catch(error => {
  console.error('An error occurred during digest generation:', error);
  process.exit(1);
});
