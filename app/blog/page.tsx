import fs from "fs"
import path from "path"
import matter from "gray-matter"

type PostMeta = {
  title?: string
  date?: string | Date
  tags?: string[]
}

type PostListItem = {
  slug: string
  title: string
  date: string | null
  tags: string[]
}

function formatDate(d: unknown): string | null {
  if (!d) return null
  if (d instanceof Date) return d.toISOString().slice(0, 10) // YYYY-MM-DD
  return String(d)
}

function getAllPosts(): PostListItem[] {
  const postsDir = path.join(process.cwd(), "posts")
  if (!fs.existsSync(postsDir)) return []

  const files = fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))

  const posts: PostListItem[] = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, "")
    const fullPath = path.join(postsDir, filename)
    const raw = fs.readFileSync(fullPath, "utf8")

    const { data } = matter(raw)
    const meta = data as PostMeta

    return {
      slug,
      title: meta.title ?? slug,
      date: formatDate(meta.date),
      tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
    }
  })

  // Sort newest first if dates exist
  posts.sort((a, b) => {
    if (!a.date && !b.date) return 0
    if (!a.date) return 1
    if (!b.date) return -1
    return a.date < b.date ? 1 : -1
  })

  return posts
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 20px" }}>
      <header style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "2.25rem", fontWeight: 800, margin: 0 }}>
          Engineering Blog
        </h1>
        <p style={{ marginTop: 10, opacity: 0.75, lineHeight: 1.6 }}>
          Writing about end-to-end ownership, documentation, debugging, and how
          engineering work stays visible.
        </p>
      </header>

      {posts.length === 0 ? (
        <p style={{ opacity: 0.75 }}>
          No posts yet. Add a markdown file under <code>posts/</code>.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {posts.map((p) => (
            <li
              key={p.slug}
              style={{
                padding: "18px 0",
                borderBottom: "1px solid rgba(0,0,0,0.08)",
              }}
            >
              <a
                href={`/blog/${p.slug}`}
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                {p.title}
              </a>

              <div style={{ marginTop: 6, opacity: 0.7, fontSize: "0.95rem" }}>
                {p.date ? <span>{p.date}</span> : <span>—</span>}
                {p.tags.length > 0 ? (
                  <span style={{ marginLeft: 10 }}>
                    · {p.tags.join(", ")}
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}