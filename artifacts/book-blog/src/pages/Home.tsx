import { Link } from "wouter";
import { useBookPosts } from "@/hooks/use-book-posts";
import BookCover from "@/components/BookCover";

export default function Home() {
  const { posts, isLoading } = useBookPosts();

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-3xl">
      <div className="mb-16 md:mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 max-w-2xl sm:max-w-none">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
            A Reading Journal
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
            Market Histories &amp; Financial Follies.
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed text-balance">
            Notes on the mechanics of money, the hubris of quants, and the evolution of the modern market — one book at a time.
          </p>
        </div>
        <Link
          href="/submit"
          className="inline-flex shrink-0 items-center justify-center px-6 py-3 border border-primary/30 hover:border-primary text-primary transition-all duration-300 rounded-md font-mono text-sm uppercase tracking-widest bg-primary/5 hover:bg-primary/10"
        >
          + Add a Book
        </Link>
      </div>

      {isLoading ? (
        <div className="flex flex-col divide-y divide-border/60 border-t border-border/60">
          {[0, 1].map((i) => (
            <div key={i} className="py-10">
              <div className="h-40 w-full rounded-md bg-muted animate-pulse" />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-border/60 border-t border-border/60">
          {posts.map((book) => (
            <Link key={book.slug} href={`/books/${book.slug}`} className="group block focus:outline-none">
              <article className="flex flex-col sm:flex-row gap-6 py-10">
                <div className="w-full sm:w-40 shrink-0">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-muted border border-border relative">
                    <div className="absolute inset-0 bg-primary/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                    <BookCover
                      title={book.title}
                      author={book.author}
                      image={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">
                    <span>{book.year}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                    <span>{book.author}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {book.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {book.dek}
                  </p>
                  <span className="inline-flex items-center font-mono text-sm text-primary font-semibold">
                    Read the post
                    <svg className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
