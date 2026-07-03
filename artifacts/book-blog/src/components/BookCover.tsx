interface BookCoverProps {
  title: string;
  author: string;
  image?: string | null;
  alt: string;
  className?: string;
}

function hashToHue(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % 360;
}

export default function BookCover({ title, author, image, alt, className }: BookCoverProps) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        className={className}
        loading="lazy"
      />
    );
  }

  const hue = hashToHue(title + author);

  return (
    <div
      className={`${className ?? ""} flex flex-col items-center justify-center text-center p-6`}
      style={{
        background: `linear-gradient(135deg, hsl(${hue}, 45%, 22%), hsl(${(hue + 40) % 360}, 40%, 14%))`,
      }}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-white/60 mb-3">
        Reader Submission
      </span>
      <span className="text-xl md:text-2xl font-bold text-white text-balance leading-snug">
        {title}
      </span>
      <span className="mt-3 text-sm text-white/70 font-mono">{author}</span>
    </div>
  );
}
