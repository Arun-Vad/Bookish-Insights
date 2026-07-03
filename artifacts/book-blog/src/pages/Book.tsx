import { useParams, Link } from "wouter";
import { getBookBySlug, books } from "@/data/books";
import NotFound from "./not-found";

export default function Book() {
  const params = useParams();
  const slug = params.slug || "";
  const book = getBookBySlug(slug);

  if (!book) {
    return <NotFound />;
  }

  const currentIndex = books.findIndex(b => b.slug === slug);
  const prevBook = currentIndex > 0 ? books[currentIndex - 1] : null;
  const nextBook = currentIndex < books.length - 1 ? books[currentIndex + 1] : null;

  return (
    <article className="min-h-screen pb-24">
      {/* Hero Section */}
      <header className="container mx-auto px-4 pt-12 md:pt-20 pb-12 max-w-4xl text-center">
        <div className="inline-flex items-center justify-center gap-3 mb-6 font-mono text-sm text-primary font-bold uppercase tracking-wider border border-primary/20 px-4 py-1.5 rounded-full bg-primary/5">
          <span>{book.year}</span>
          <span className="w-1 h-1 rounded-full bg-primary/50" />
          <span>{book.author}</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-8 text-balance">
          {book.title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-sans leading-relaxed text-balance mx-auto max-w-3xl">
          {book.dek}
        </p>
      </header>

      {/* Featured Image */}
      <div className="container mx-auto px-4 max-w-5xl mb-16 md:mb-24">
        <figure className="relative bg-card rounded-xl overflow-hidden border border-border shadow-2xl shadow-primary/5">
          <div className="aspect-[16/9] md:aspect-[21/9] w-full bg-muted">
            <img
              src={book.image}
              alt={book.caricatureCaption}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <figcaption className="p-4 md:p-6 bg-card border-t border-border font-mono text-sm md:text-base text-muted-foreground text-center">
            {book.caricatureCaption}
          </figcaption>
        </figure>
      </div>

      {/* Takeaways Section */}
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-12 border-b border-border/50 pb-4">
          <h2 className="text-2xl font-bold font-sans text-foreground">Key Takeaways</h2>
        </div>
        <ol className="custom-list-counter space-y-8">
          {book.takeaways.map((takeaway, idx) => (
            <li key={idx} className="text-lg md:text-xl leading-relaxed text-foreground/90 font-sans">
              {takeaway}
            </li>
          ))}
        </ol>
      </div>

      {/* Navigation Footer */}
      <div className="container mx-auto px-4 max-w-4xl mt-24 pt-12 border-t border-border/50">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
          {prevBook ? (
            <Link href={`/books/${prevBook.slug}`} className="group flex flex-col items-start w-full sm:w-1/2 focus:outline-none">
              <span className="font-mono text-xs text-muted-foreground mb-2 group-hover:text-primary transition-colors">Previous</span>
              <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors underline-offset-4 group-hover:underline line-clamp-1">{prevBook.title}</span>
            </Link>
          ) : <div className="w-full sm:w-1/2" />}
          
          <div className="hidden sm:block w-px h-12 bg-border" />

          {nextBook ? (
            <Link href={`/books/${nextBook.slug}`} className="group flex flex-col items-end text-right w-full sm:w-1/2 focus:outline-none">
              <span className="font-mono text-xs text-muted-foreground mb-2 group-hover:text-primary transition-colors">Next</span>
              <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors underline-offset-4 group-hover:underline line-clamp-1">{nextBook.title}</span>
            </Link>
          ) : <div className="w-full sm:w-1/2" />}
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/" className="inline-flex items-center font-mono text-sm font-bold text-primary hover:text-foreground transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Index
          </Link>
        </div>
      </div>
    </article>
  );
}
