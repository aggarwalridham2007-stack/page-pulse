import * as cheerio from 'cheerio';

export interface AuditReport {
  httpStatus: number;
  responseTime: number;
  pageTitle: string | null;
  metaDescription: string | null;
  h1Count: number;
  imagesMissingAlt: number;
  wordCount: number;
}

export function parseHtml(html: string): Omit<AuditReport, 'httpStatus' | 'responseTime'> {
  const $ = cheerio.load(html);
  
  const pageTitle = $('title').first().text().trim() || null;
  
  const metaDescription = $('meta[name="description"]').attr('content')?.trim() || 
                          $('meta[property="og:description"]').attr('content')?.trim() || 
                          null;
                          
  const h1Count = $('h1').length;
  
  let imagesMissingAlt = 0;
  $('img').each((_, el) => {
    const alt = $(el).attr('alt');
    // Count if the alt attribute is missing entirely.
    if (alt === undefined) {
      imagesMissingAlt++;
    }
  });

  // Calculate approximate word count
  // Remove script and style tags before getting text
  $('script, style, noscript').remove();
  const textContent = $('body').text();
  
  // Split by whitespace to approximate word count
  const words = textContent.trim().split(/\s+/).filter(word => word.length > 0);
  const wordCount = words.length;

  return {
    pageTitle,
    metaDescription,
    h1Count,
    imagesMissingAlt,
    wordCount
  };
}
