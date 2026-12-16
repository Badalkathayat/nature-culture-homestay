interface GoogleIconProps {
  className?: string;
}

/**
 * Monochrome-compatible Google "G" emblem using currentColor so it adapts
 * seamlessly across light and dark editorial surfaces without external assets.
 */
export function GoogleIcon({ className = "w-4 h-4" }: GoogleIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5c-.2 1.3-1 2.4-2.1 3.1v2.6h3.4c2-1.8 3-4.5 3-7.6Z" />
      <path d="M12 22c2.7 0 5-.9 6.7-2.4l-3.4-2.6c-.9.6-2.1 1-3.3 1-2.5 0-4.7-1.7-5.5-4H3v2.7C4.7 19.9 8.1 22 12 22Z" />
      <path d="M6.5 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.3H3C2.4 8.7 2 10.3 2 12s.4 3.3 1 4.7L6.5 14Z" />
      <path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8C16.9 3.1 14.7 2 12 2 8.1 2 4.7 4.1 3 7.3L6.5 10C7.3 7.7 9.5 6 12 6Z" />
    </svg>
  );
}
