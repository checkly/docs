/**
 * Support markers for option and support tables.
 *
 * Replaces the ✅ / ❌ emoji that used to fill the "Required", "Supported" and
 * "Configurable" columns. Emoji render differently per platform, are announced
 * as "white heavy check mark" / "cross mark" by screen readers, and carry no
 * meaning on their own, so every usage passes a `label` that matches its column.
 *
 * Styling lives in /style.css (`.support-mark`), not in Tailwind utility
 * classes: Mintlify's production build only ships the utilities its own UI
 * uses, so arbitrary values work in `mint dev` but go missing once compiled.
 *
 * Check icon from Tabler Icons (MIT): see /snippets/tabler-LICENSE.txt.
 */

export const Supported = ({ label = "Supported" }) => (
  <span className="support-mark support-mark-yes" role="img" aria-label={label}>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12l5 5l10 -10" />
    </svg>
  </span>
);

export const NotSupported = ({ label = "Not supported" }) => (
  <span className="support-mark support-mark-no" role="img" aria-label={label}>
    <span aria-hidden="true">–</span>
  </span>
);
