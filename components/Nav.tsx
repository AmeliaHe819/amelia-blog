export default function Nav() {
  return (
    <header
      style={{
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        background: "white",
        zIndex: 10,
      }}
    >
      <nav
        style={{
          maxWidth: 780,
          margin: "0 auto",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="/"
          style={{
            fontWeight: 800,
            textDecoration: "none",
            color: "inherit",
            letterSpacing: "-0.01em",
          }}
        >
          Amelia
        </a>

        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <a href="/blog" style={{ textDecoration: "none", color: "inherit", opacity: 0.85 }}>
            Blog
          </a>
          <a
            href="/projects"
            style={{ textDecoration: "none", color: "inherit", opacity: 0.85 }}
          >
            Projects
          </a>
          <a
            href="https://github.com/AmeliaHe819"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none", color: "inherit", opacity: 0.85 }}
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  )
}