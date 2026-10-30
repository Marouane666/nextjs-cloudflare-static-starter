import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p className="lede">There&apos;s no page at this address.</p>
      <p style={{ marginTop: "1.5rem" }}>
        <Link href="/">Go to the home page</Link>
      </p>
    </main>
  );
}
