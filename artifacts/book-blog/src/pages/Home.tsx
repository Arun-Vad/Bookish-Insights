import { Link } from "wouter";
import { books } from "@/data/books";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-24 max-w-5xl">
      <div className="mb-16 md:mb-24 text-center md:text-left max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
          Market Histories &amp; Financial Follies.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-sans leading-relaxed text-balance">
          A personal collection of notes on the mechanics of money, the hubris of quants, and the evolution of the modern market.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        {books.map((book) => (
          <Link key={book.slug} href={`/books/${book.slug}`} className="group block focus:outline-none">
            <article className="flex flex-col h-full bg-card rounded-lg overflow-hidden border border-border transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
              <div className="aspect-[4/3] w-full overflow-hidden bg-muted border-b border-border relative">
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4 font-mono text-xs text-primary font-bold uppercase tracking-wider">
                  <span>{book.year}</span>
                  <span className="w-1 h-1 rounded-full bg-primary/50" />
                  <span>{book.author}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors decoration-primary decoration-2 underline-offset-4 group-hover:underline">
                  {book.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed flex-1">
                  {book.dek}
                </p>
                <div className="mt-8 flex items-center font-mono text-sm text-primary font-semibold">
                  Read Notes
                  <svg className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
