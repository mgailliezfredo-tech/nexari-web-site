/**
 * SkipLink — accessibility helper.
 * Visible only on keyboard focus. Allows skipping nav and jumping to #main.
 * Mount as the very first element inside <body> in layout.tsx.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="
        sr-only
        focus:not-sr-only
        focus:fixed
        focus:top-3
        focus:left-3
        focus:z-[9999]
        focus:px-4
        focus:py-2
        focus:rounded-md
        focus:bg-[#1A1A1A]
        focus:text-white
        focus:text-sm
        focus:font-medium
        focus:outline
        focus:outline-2
        focus:outline-offset-2
        focus:outline-white
        focus:shadow-lg
      "
    >
      Aller au contenu principal
    </a>
  );
}

export default SkipLink;
