import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Blog — Aarogya Ojha",
  description:
    "Articles and deep dives on full-stack architecture, machine learning, NLP, and system design by Aarogya Ojha.",
  alternates: {
    canonical: "https://aarogyaojha.com.np/blog",
  },
  openGraph: {
    title: "Blog — Aarogya Ojha",
    description:
      "Articles and deep dives on full-stack architecture, machine learning, NLP, and system design by Aarogya Ojha.",
    url: "https://aarogyaojha.com.np/blog",
    siteName: "Aarogya Ojha",
    images: [
      {
        url: "https://aarogyaojha.com.np/assets/images/my-avatar.jpg",
        width: 800,
        height: 800,
        alt: "Aarogya Ojha - Blog",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Aarogya Ojha",
    description:
      "Articles and deep dives on full-stack architecture, machine learning, NLP, and system design by Aarogya Ojha.",
    images: ["https://aarogyaojha.com.np/assets/images/my-avatar.jpg"],
  },
};

interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  category: string;
  coverImage?: string | null;
}

const HASHNODE_RSS_FEED_URL = "https://aarogyaojha.hashnode.dev/rss.xml";

function extractCdataOrText(xml: string, tag: string): string {
  const cdataRegex = new RegExp(
    `<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`,
    "i"
  );
  const cdataMatch = xml.match(cdataRegex);
  if (cdataMatch) {
    return cdataMatch[1].trim();
  }

  const tagRegex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = xml.match(tagRegex);
  return match ? match[1].trim() : "";
}

function extractCategory(xml: string): string {
  const match =
    xml.match(/<category[^>]*><!\[CDATA\[([\s\S]*?)\]\]><\/category>/i) ||
    xml.match(/<category[^>]*>([\s\S]*?)<\/category>/i);
  if (!match || !match[1]) return "Article";
  const cat = match[1].trim();
  return cat.charAt(0).toUpperCase() + cat.slice(1);
}

function extractEnclosureUrl(xml: string): string | null {
  const match = xml.match(/<enclosure[^>]*url="([^"]*)"/i);
  return match ? match[1] : null;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(HASHNODE_RSS_FEED_URL, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return [];
    }

    const xml = await response.text();
    const itemBlocks = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

    const posts: BlogPost[] = itemBlocks.map((itemXml) => {
      const title = extractCdataOrText(itemXml, "title");
      const link = extractCdataOrText(itemXml, "link");
      const pubDate = extractCdataOrText(itemXml, "pubDate");
      const rawDescription = extractCdataOrText(itemXml, "description");
      const category = extractCategory(itemXml);
      const coverImage = extractEnclosureUrl(itemXml);

      let cleanDesc = stripHtml(rawDescription);
      if (
        cleanDesc &&
        !cleanDesc.endsWith(".") &&
        !cleanDesc.endsWith("!") &&
        !cleanDesc.endsWith("?")
      ) {
        cleanDesc += "...";
      }

      return {
        title,
        link,
        pubDate,
        description: cleanDesc,
        category,
        coverImage,
      };
    });

    return posts;
  } catch (error) {
    console.warn("Failed to fetch or parse Hashnode RSS feed:", error);
    return [];
  }
}

function formatDate(dateString: string): string {
  try {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  } catch {
    return dateString;
  }
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <article className="blog active">
      <header>
        <h1 className="h2 article-title">Blog</h1>
      </header>

      <section className="blog-posts">
        {posts.length > 0 ? (
          <ul className="blog-posts-list">
            {posts.map((post) => (
              <li key={post.link || post.title} className="blog-post-item">
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read article: ${post.title}`}
                >
                  <figure className="blog-banner-box">
                    <Image
                      src={post.coverImage || "/assets/images/blog-1.jpg"}
                      alt={post.title}
                      width={400}
                      height={230}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </figure>

                  <div className="blog-content">
                    <div className="blog-meta">
                      <p className="blog-category">{post.category}</p>
                      <span className="dot"></span>
                      <time dateTime={post.pubDate}>
                        {formatDate(post.pubDate)}
                      </time>
                    </div>

                    <h2 className="h3 blog-item-title">{post.title}</h2>

                    <p className="blog-text">{post.description}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div
            style={{
              padding: "35px 25px",
              background: "var(--border-gradient-onyx)",
              borderRadius: "16px",
              border: "1px solid var(--jet)",
              textAlign: "center",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "1px",
                background: "var(--bg-gradient-jet)",
                borderRadius: "inherit",
                zIndex: -1,
              }}
            ></div>
            <p
              style={{
                color: "var(--light-gray)",
                fontSize: "16px",
                marginBottom: "20px",
              }}
            >
              Writing and notes are published directly on Hashnode.
            </p>
            <a
              href="https://aarogyaojha.hashnode.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="form-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                padding: "10px 22px",
                width: "max-content",
                margin: "0 auto",
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              <span>Visit Hashnode Blog &rarr;</span>
            </a>
          </div>
        )}

        <div style={{ marginTop: "35px", textAlign: "center" }}>
          <a
            href="https://aarogyaojha.hashnode.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="form-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              padding: "12px 26px",
              width: "max-content",
              margin: "0 auto",
              textDecoration: "none",
            }}
          >
            <span>View all posts on Hashnode &rarr;</span>
          </a>
        </div>
      </section>
    </article>
  );
}
