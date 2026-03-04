export default function Home() {
  return (
    <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 20px" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 800 }}>
        Amelia
      </h1>

      <p style={{ marginTop: 12, lineHeight: 1.7 }}>
        Software engineer writing about engineering culture,
        debugging systems, and how real work gets done inside tech companies.
      </p>

      <nav style={{ marginTop: 32 }}>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: 12 }}>
            <a href="/blog">Engineering Blog →</a>
          </li>

          <li style={{ marginBottom: 12 }}>
            <a href="/projects">Projects →</a>
          </li>

          <li>
            <a href="https://github.com/AmeliaHe819">GitHub →</a>
          </li>
        </ul>
      </nav>
    </main>
  )
}