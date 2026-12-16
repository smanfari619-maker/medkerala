/* eslint-disable @next/next/no-html-link-for-pages */
'use client';

import React from 'react';

// global-error renders its own <html>/<body>, so the app's CSS is not loaded.
// The few rules below mirror the design tokens (cream / ink / brass, IBM Plex Sans
// style heading, one pill button) so this page still belongs to the site.
const shellStyles = `
  html, body { margin: 0; padding: 0; }
  body {
    background: #FAF7F2;
    color: #1B4332;
    font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .shell {
    min-height: 100dvh;
    display: grid;
    place-items: center;
    padding: 24px 16px;
  }
  .shell-inner { max-width: 420px; width: 100%; text-align: center; }
  .shell-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: 16px;
    border: 1px solid rgba(27, 67, 50, 0.1);
    color: #8C6D37;
    font-size: 24px;
    margin-bottom: 24px;
  }
  .shell-eyebrow {
    display: block;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #8C6D37;
    margin-bottom: 16px;
  }
  .shell-title {
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 400;
    font-size: clamp(1.75rem, 4vw, 2.5rem);
    line-height: 1.12;
    letter-spacing: -0.015em;
    margin: 0 0 16px;
  }
  .shell-lede {
    font-size: 1rem;
    line-height: 1.65;
    color: #3D4A43;
    margin: 0 0 32px;
  }
  .shell-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
  .shell-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 12px 24px;
    border-radius: 9999px;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: transform 200ms cubic-bezier(0.25, 1, 0.5, 1), background-color 200ms cubic-bezier(0.25, 1, 0.5, 1);
  }
  .shell-btn:focus-visible { outline: 2px solid #2D6A4F; outline-offset: 2px; }
  .shell-btn:active { transform: scale(0.98); }
  .shell-btn--primary { border: 0; background: #1B4332; color: #FFFFFF; }
  .shell-btn--primary:hover { background: #2D6A4F; }
  .shell-btn--quiet { border: 1px solid rgba(27, 67, 50, 0.25); background: transparent; color: #1B4332; }
  .shell-btn--quiet:hover { background: #1B4332; color: #FFFFFF; }
  @media (prefers-reduced-motion: reduce) {
    .shell-btn { transition: none; }
  }
`;

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: shellStyles }} />
      </head>
      <body>
        <main className="shell">
          <div className="shell-inner">
            <span className="shell-mark" aria-hidden="true">!</span>
            <span className="shell-eyebrow">TreatInKerala</span>
            <h1 className="shell-title">The page could not be loaded</h1>
            <p className="shell-lede">
              A critical error occurred while loading the application shell. Reload the
              application, or return to the homepage and try again.
            </p>
            <div className="shell-actions">
              <button type="button" className="shell-btn shell-btn--primary" onClick={() => reset()}>
                Reload application
              </button>
              <a className="shell-btn shell-btn--quiet" href="/">
                Go to homepage
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
