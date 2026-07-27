/**
 * @jest-environment node
 */
import { parseHtml } from '../src/lib/parser';

describe('HTML Parser', () => {
  it('parses a valid HTML document correctly (happy path)', () => {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Test Page Title</title>
          <meta name="description" content="This is a test description.">
        </head>
        <body>
          <h1>Heading 1</h1>
          <h1>Another Heading 1</h1>
          <p>This is a paragraph with some words to count. It has exactly fifteen words in total here.</p>
          <img src="test1.jpg" alt="A test image">
          <img src="test2.jpg"> <!-- Missing alt -->
          <img src="test3.png"> <!-- Missing alt -->
        </body>
      </html>
    `;
    
    const result = parseHtml(html);
    
    expect(result.pageTitle).toBe('Test Page Title');
    expect(result.metaDescription).toBe('This is a test description.');
    expect(result.h1Count).toBe(2);
    expect(result.imagesMissingAlt).toBe(2);
    expect(result.wordCount).toBe(22);
  });

  it('handles missing tags gracefully', () => {
    const html = `
      <!DOCTYPE html>
      <html>
        <head></head>
        <body>
          <p>Only text.</p>
        </body>
      </html>
    `;
    
    const result = parseHtml(html);
    
    expect(result.pageTitle).toBeNull();
    expect(result.metaDescription).toBeNull();
    expect(result.h1Count).toBe(0);
    expect(result.imagesMissingAlt).toBe(0);
    expect(result.wordCount).toBe(2);
  });

  it('handles empty or malformed HTML correctly', () => {
    const result = parseHtml('');
    
    expect(result.pageTitle).toBeNull();
    expect(result.metaDescription).toBeNull();
    expect(result.h1Count).toBe(0);
    expect(result.imagesMissingAlt).toBe(0);
    expect(result.wordCount).toBe(0);
  });
});
