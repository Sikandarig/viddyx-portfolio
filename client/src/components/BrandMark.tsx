interface BrandMarkProps {
  className?: string;
}

export default function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <div className={`flex min-w-[120px] items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 56 40"
        width="56"
        height="40"
        aria-hidden="true"
        className="h-9 w-[50px] shrink-0"
      >
        <path d="M10 4H39L37 12L17 29H34L32 36H2L4 28L24 12H8Z" fill="#F8FAF7" />
        <path d="M42 11.5a1.5 1.5 0 0 1 2.4-1.2l10 7.5a1.5 1.5 0 0 1 0 2.4l-10 7.5a1.5 1.5 0 0 1-2.4-1.2z" fill="#D4A017" />
      </svg>
      <span className="font-heading text-xl font-bold italic tracking-tight text-foreground">Zelwick</span>
    </div>
  );
}
