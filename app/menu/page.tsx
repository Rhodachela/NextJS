import Link from "next/link";

export default function MenuPage() {
  return (
    <div>
      <h2>Menu</h2>

      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/menu">Menu</Link>
        </li>
      </ul>
    </div>
  );
}
