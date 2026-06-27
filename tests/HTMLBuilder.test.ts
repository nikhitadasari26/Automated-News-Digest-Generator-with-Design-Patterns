import { HTMLBuilder } from '../src/HTMLBuilder';

describe('HTMLBuilder (Builder Pattern)', () => {
  it('should construct HTML document with tags', () => {
    const builder = new HTMLBuilder();
    
    builder.addHeader('Test Digest');
    builder.addSection('Technology', [
      { title: 'Tech News 1', url: 'http://tech.com/1', source: 'TechSource' }
    ]);
    builder.addFooter();

    const html = builder.build();

    expect(html).toContain('<h1>Test Digest</h1>');
    expect(html).toContain('<h2>Technology</h2>');
    expect(html).toContain('<ul>');
    expect(html).toContain('<li><a href="http://tech.com/1">Tech News 1</a> - <em>TechSource</em></li>');
    expect(html).toContain('<footer>');
  });
});
