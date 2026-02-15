import { GoogleGenAI } from "@google/genai";
import { ConversionStyle } from '../types';

const getSystemInstruction = (style: ConversionStyle, isHtml: boolean = false): string => {
  const baseInstruction = "You are an expert Markdown converter. Your goal is to take input text and convert it into clean, well-structured, and semantic Markdown.";
  
  const htmlContext = isHtml 
    ? " The input is raw HTML from a website. You must extract the main content (article body, documentation text, etc.) while ignoring navigation bars, footers, sidebars, advertisements, and scripts. Preserve the semantic structure (headers, lists, tables) of the main content." 
    : "";

  switch (style) {
    case ConversionStyle.BLOG_POST:
      return `${baseInstruction}${htmlContext} Format the output as an engaging blog post. Use H1 for the title, H2/H3 for sections, and include bullet points for readability. Add a '## Key Takeaways' section at the end.`;
    case ConversionStyle.DOCUMENTATION:
      return `${baseInstruction}${htmlContext} Format the output as technical documentation. Use clear headers, code blocks (if applicable, even pseudo-code), and structured lists. Ensure precision and clarity.`;
    case ConversionStyle.SUMMARY:
      return `${baseInstruction}${htmlContext} Create a concise summary in Markdown. Use bullet points heavily and bold key terms. Keep it brief and high-level.`;
    case ConversionStyle.TABLES:
      return `${baseInstruction}${htmlContext} Analyze the data and present it primarily using Markdown tables. If the text allows, organize comparisons or lists into columns.`;
    case ConversionStyle.EMAIL:
      return `${baseInstruction}${htmlContext} Format as a professional email draft in Markdown. Include a Subject line as H3, and standard email body formatting.`;
    case ConversionStyle.TWEET_THREAD:
      return `${baseInstruction}${htmlContext} Convert the text into a thread of tweets. Separate each tweet with a horizontal rule (---). Ensure each section is concise.`;
    case ConversionStyle.STANDARD:
    default:
      return `${baseInstruction}${htmlContext} Preserve the original structure but enhance it with Markdown syntax (headers, lists, bold, italics) where appropriate.`;
  }
};

export const fetchUrlContent = async (url: string): Promise<string> => {
  const cleanUrl = url.trim();
  try {
    new URL(cleanUrl);
  } catch (e) {
    throw new Error("Please enter a valid URL (including http:// or https://).");
  }

  // Strategy Pattern for Proxies
  const proxies = [
    {
      name: 'corsproxy',
      url: (u: string) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
      extract: async (r: Response) => await r.text()
    },
    {
      name: 'allorigins',
      url: (u: string) => `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`,
      extract: async (r: Response) => {
        const data = await r.json();
        return data.contents;
      }
    }
  ];

  let htmlContent = '';
  let lastError = null;

  // Try proxies sequentially
  for (const proxy of proxies) {
    try {
      console.log(`Attempting fetch via ${proxy.name}...`);
      const response = await fetch(proxy.url(cleanUrl));
      
      if (response.ok) {
        const content = await proxy.extract(response);
        if (content && content.length > 100) { // Basic validation check
          htmlContent = content;
          break; // Success, exit loop
        }
      }
    } catch (e: any) {
      console.warn(`Proxy ${proxy.name} failed:`, e);
      lastError = e;
    }
  }

  if (!htmlContent) {
    throw new Error("Failed to fetch content. The website might be blocking automated access or the URL is invalid.");
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');

    // Aggressive cleanup to remove noise and save tokens
    const junkSelectors = [
      'script', 'style', 'noscript', 'iframe', 'svg', 'canvas',
      'nav', 'footer', 'header', 'aside', 
      '.ad', '.ads', '.advertisement', '.popup', '.cookie-banner', '.social-share', 
      '#sidebar', '#comments', '.comments-area',
      '[role="alert"]', '[role="banner"]', '[role="navigation"]', '[aria-hidden="true"]',
      'button', 'input', 'form', 'link', 'meta'
    ];
    
    junkSelectors.forEach(selector => {
      doc.querySelectorAll(selector).forEach(el => el.remove());
    });

    // Intelligent content extraction
    // Priority: <article> -> <main> -> [role="main"] -> <body>
    const contentSelectors = ['article', 'main', '[role="main"]', '#main-content', '.post-content', '.article-body'];
    let mainElement = null;

    for (const selector of contentSelectors) {
      const el = doc.querySelector(selector);
      if (el) {
        mainElement = el;
        break;
      }
    }

    const finalContent = mainElement ? mainElement.innerHTML : doc.body.innerHTML;

    // Remove empty tags and excessive whitespace to cleanup the string
    return finalContent
      .replace(/<[^>]+>\s*<\/[^>]+>/g, '') // Remove empty tags
      .replace(/\s+/g, ' ')
      .trim();

  } catch (error: any) {
    console.error("HTML Parsing Error:", error);
    throw new Error("Failed to process the website content.");
  }
};

export const convertTextToMarkdown = async (text: string, style: ConversionStyle, isHtml: boolean = false): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: text,
      config: {
        systemInstruction: getSystemInstruction(style, isHtml),
        temperature: 0.3,
      },
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to convert text. Please try again.");
  }
};