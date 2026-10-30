export default function Home() {
  return (
    <main>
      <h1>It&apos;s deployed.</h1>
      <p className="lede">
        This page is a static file, built by Next.js and served by Cloudflare Workers. No
        server, no OpenNext, no hosting bill.
      </p>

      <h2>Make it yours</h2>
      <ol>
        <li>
          Replace this page in <code>app/page.tsx</code> and change the project name in{" "}
          <code>wrangler.jsonc</code> and <code>package.json</code>.
        </li>
        <li>
          Build the site. Next.js writes plain files to <code>out/</code>:
          <pre>
            <code>npm run build</code>
          </pre>
        </li>
        <li>
          Deploy, or connect the repo in the Cloudflare dashboard so every push deploys:
          <pre>
            <code>npx wrangler deploy</code>
          </pre>
        </li>
      </ol>

      <footer>
        Step-by-step guide, including custom domains, HTTPS and free email:{" "}
        <a href="https://devtoolpick.com/guides/deploy-nextjs-cloudflare-free/">
          How I deployed a Next.js site on Cloudflare for free
        </a>
      </footer>
    </main>
  );
}
