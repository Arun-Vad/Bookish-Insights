import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center container mx-auto px-4">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-bold font-mono text-primary mb-6">404</h1>
        <h2 className="text-3xl font-bold text-foreground mb-4">Volume Not Found</h2>
        <p className="text-lg text-muted-foreground mb-8">
          The text you are looking for has either been misfiled, permanently archived, or never existed in this collection.
        </p>
        <Link href="/" className="inline-flex items-center px-6 py-3 border border-border hover:border-primary text-foreground hover:text-primary transition-all duration-300 rounded-md font-mono text-sm uppercase tracking-widest bg-card hover:bg-primary/5">
          Return to Index
        </Link>
      </div>
    </div>
  );
}
