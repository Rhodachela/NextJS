import Link from "next/link";

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "200px",
        background: "#f0f0f0",
        padding: "1rem",
        height: "calc(100vh - 60px)",
      }}
    >
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ marginBottom: "1rem" }}>
          <Link href="/">🏠 Home</Link>
        </li>
        <li>
          <Link href="/menu">📋 Menu</Link>
        </li>
        <li>
          <Link href="/products" className="hover:text-blue-600">
            ➕ Add Product
          </Link>
        </li>
      </ul>
    </aside>
  );
}
