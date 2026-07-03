import { useParams, Link } from "wouter";
import { useBookPosts } from "@/hooks/use-book-posts";
import BookCover from "@/components/BookCover";
import GrowthChart from "@/components/GrowthChart";
import NotFound from "./not-found";

export default function Book() {
  const params = useParams();
  const slug = params.slug || "";
  const { posts, isLoading } = useBookPosts();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-3xl">
        <div className="h-10 w-2/3 mx-auto rounded bg-muted animate-pulse mb-6" />
        <div className="h-64 w-full rounded-xl bg-muted animate-pulse" />
      </div>
    );
  }

  const currentIndex = posts.findIndex((b) => b.slug === slug);
  const book = currentIndex >= 0 ? posts[currentIndex] : undefined;

  if (!book) {
    return <NotFound />;
  }

  const prevBook = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const nextBook = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  return (
    <article className="min-h-screen pb-24">
      {/* Post Header */}
      <header className="container mx-auto px-4 pt-12 md:pt-20 pb-10 max-w-2xl">
        <Link href="/" className="inline-flex items-center font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors mb-8">
          <svg className="w-3.5 h-3.5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          All Posts
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 text-balance">
          {book.title}
        </h1>
        <div className="flex items-center gap-3 font-mono text-sm text-muted-foreground uppercase tracking-wider mb-6">
          <span className="text-primary font-semibold">{book.author}</span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
          <span>{book.year}</span>
        </div>
        <p className="text-xl text-muted-foreground leading-relaxed text-balance border-l-2 border-primary/40 pl-5">
          {book.dek}
        </p>
      </header>

      {/* Featured Illustration */}
      <div className="container mx-auto px-4 max-w-2xl mb-12">
        <figure className="rounded-lg overflow-hidden border border-border bg-card">
          <div className="aspect-[4/3] w-full bg-muted">
            <BookCover
              title={book.title}
              author={book.author}
              image={book.image}
              alt={book.caricatureCaption}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <figcaption className="p-4 bg-card border-t border-border font-mono text-xs md:text-sm text-muted-foreground italic">
            {book.caricatureCaption}
          </figcaption>
        </figure>
      </div>

      {/* Article Body */}
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="prose prose-lg dark:prose-invert max-w-none prose-p:text-foreground/90 prose-p:leading-relaxed prose-p:font-normal">
          <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-2 first-letter:float-left first-letter:leading-[0.9]">
            {book.takeaways[0]}
          </p>
          {book.chart ? (
            <>
              {book.takeaways.slice(1, Math.ceil(book.takeaways.length / 2)).map((takeaway, idx) => (
                <p key={idx}>{takeaway}</p>
              ))}
              <GrowthChart chart={book.chart} />
              {book.takeaways.slice(Math.ceil(book.takeaways.length / 2)).map((takeaway, idx) => (
                <p key={idx}>{takeaway}</p>
              ))}
            </>
          ) : (
            book.takeaways.slice(1).map((takeaway, idx) => (
              <p key={idx}>{takeaway}</p>
            ))
          )}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="container mx-auto px-4 max-w-2xl mt-20 pt-10 border-t border-border/50">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
          {prevBook ? (
            <Link href={`/books/${prevBook.slug}`} className="group flex flex-col items-start w-full sm:w-1/2 focus:outline-none">
              <span className="font-mono text-xs text-muted-foreground mb-2 group-hover:text-primary transition-colors">&larr; Previous</span>
              <span className="text-lg font-bold text-foreground group-hover:text-primary transition-colors underline-offset-4 group-hover:underline line-clamp-1">{prevBook.title}</span>
            </Link>
          ) : <div className="w-full sm:w-1/2" />}

          {nextBook ? (
            <Link href={`/books/${nextBook.slug}`} className="group flex flex-col items-start sm:items-end sm:text-right w-full sm:w-1/2 focus:outline-none">
              <span className="font-mono text-xs text-muted-foreground mb-2 group-hover:text-primary transition-colors">Next &rarr;</span>
              <span className="text-lg font-bold text-foreground group-hover:text-primary transition-colors underline-offset-4 group-hover:underline line-clamp-1">{nextBook.title}</span>
            </Link>
          ) : <div className="w-full sm:w-1/2" />}
        </div>
      </div>
    </article>
  );
}
