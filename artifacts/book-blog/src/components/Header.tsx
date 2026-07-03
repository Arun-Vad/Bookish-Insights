import { Link } from "wouter";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-sans text-xl font-bold tracking-tight text-primary transition-colors hover:text-foreground">
          Book Notes.
        </Link>
        <nav>
          <ul className="flex items-center space-x-6 text-sm font-mono tracking-tight">
            <li>
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                Index
              </Link>
            </li>
            <li>
              <Link href="/submit" className="text-muted-foreground hover:text-primary transition-colors">
                Add a Book
              </Link>
            </li>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                About
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
