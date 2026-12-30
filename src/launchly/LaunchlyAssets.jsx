import Head from "next/head";
import Script from "next/script";

// Launchly phase 1: the theme/search/notes/edit-mode behaviour lives in
// public/launchly/launchly.js (DOM injection, as in the original overlay).
// This component only loads the Launchly stylesheet and script.
// Phase 2 converts these into native React components.
export default function LaunchlyAssets() {
  return (
    <>
      <Head>
        <link rel="stylesheet" href="/launchly/launchly.css" />
      </Head>
      <Script src="/launchly/launchly.js" strategy="afterInteractive" />
    </>
  );
}
