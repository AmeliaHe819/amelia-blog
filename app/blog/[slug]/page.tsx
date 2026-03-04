import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"
import { notFound } from "next/navigation"

type PostMeta = {
  title?: string
  date?: string | Date
  tags?: string[]
}

function formatDate(d: unknown): string | null {
  if (!d) return null
  if (d instanceof Date) return d.toISOString().slice(0, 10)
  return String(d)
}

async function getPost(slug: string) {
  const postsDir = path.join(process.cwd(), "posts")

  const mdPath = path.join(postsDir, `${slug}.md`)
  const mdxPath = path.join(postsDir, `${slug}.mdx`)

  const fullPath = fs.existsSync(mdPath)
    ? mdPath
    : fs.existsSync(mdxPath)
      ? mdxPath
      : null

  if (!fullPath) return null

  const raw = fs.readFileSync(fullPath, "utf8")
  const { data, content } = matter(raw)
  const meta = data as PostMeta

  // calculate word count and reading time
  const words = content
    .replace(/\n/g, " ") // remove newlines
    .split(/\s+/)
    .filter((w) => w.length > 0)
  const wordCount = words.length
  const readingTimeMins = Math.max(1, Math.ceil(wordCount / 200))
  const readingTime = `${readingTimeMins} min read`

  const processed = await remark().use(html).process(content)
  const contentHtml = processed.toString()

  return {
    slug,
    title: meta.title ?? slug,
    date: formatDate(meta.date),
    tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
    contentHtml,
    wordCount,
    readingTime,
  }
}

// Optional but nice: prebuild routes in production
export async function generateStaticParams() {
  const postsDir = path.join(process.cwd(), "posts")
  if (!fs.existsSync(postsDir)) return []

  const files = fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))

  return files.map((f) => ({ slug: f.replace(/\.mdx?$/, "") }))
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) notFound()

  return (
    <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 20px" }}>
      <nav style={{ marginBottom: 18 }}>
        <a href="/blog" style={{ textDecoration: "none", opacity: 0.75 }}>
          ← Back to Blog
        </a>
      </nav>

      <header style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: "2.4rem", fontWeight: 900, margin: 0 }}>
          {post.title}
        </h1>

        <div style={{ marginTop: 10, opacity: 0.7, fontSize: "0.95rem" }}>
          {post.date ? <span>{post.date}</span> : <span>—</span>}
          {post.readingTime ? (
            <span style={{ marginLeft: 10 }}>{post.readingTime}</span>
          ) : null}
          {post.tags.length > 0 ? (
            <span style={{ marginLeft: 10 }}>· {post.tags.join(", ")}</span>
          ) : null}
          {typeof post.wordCount === "number" ? (
            <span style={{ marginLeft: 10 }}>· {post.wordCount.toLocaleString()} words</span>
          ) : null}
        </div>
      </header>

      <article
        style={{ lineHeight: 1.75, fontSize: "1.05rem" }}
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </main>
  )
}