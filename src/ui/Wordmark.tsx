const wordmarkByBackground = {
  cream: "/brand/artlog-wordmark-rust.svg",
  rust: "/brand/artlog-wordmark-cream.svg",
} as const;

export function Wordmark({
  background,
  alt = "ArtLog",
}: {
  background: keyof typeof wordmarkByBackground;
  alt?: string;
}) {
  return (
    <img
      className="wordmark"
      src={wordmarkByBackground[background]}
      width={682}
      height={260}
      alt={alt}
    />
  );
}
