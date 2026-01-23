import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        height: "60px",
        background: "#111",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        padding: "0 1rem",
      }}
    >
      <h2 style={{ marginRight: "2rem" }}>Dashboard</h2>

      <Link href="/" style={{ marginRight: "1rem", color: "#fff" }}>
        Home
      </Link>

      <Link href="/menu" style={{ color: "#fff" }}>
        Menu
      </Link>
    </nav>
  );
}
