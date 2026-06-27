import { Article } from './ApiClient';

export class HTMLBuilder {
  private html: string;

  constructor() {
    this.html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>News Digest</title>
</head>
<body>\n`;
  }

  public addHeader(title: string): void {
    this.html += `    <h1>${title}</h1>\n`;
  }

  public addSection(category: string, articles: Article[]): void {
    this.html += `    <h2>${category}</h2>\n`;
    this.html += `    <ul>\n`;
    for (const article of articles) {
      this.html += `        <li><a href="${article.url}">${article.title}</a> - <em>${article.source}</em></li>\n`;
    }
    this.html += `    </ul>\n`;
  }

  public addFooter(): void {
    const date = new Date().toLocaleDateString();
    this.html += `    <footer>
        <p>Generated on ${date}</p>
    </footer>
</body>
</html>`;
  }

  public build(): string {
    return this.html;
  }
}
