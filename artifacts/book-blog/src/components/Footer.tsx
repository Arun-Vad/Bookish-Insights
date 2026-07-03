export default function Footer() {
  return (
    <footer className="w-full border-t border-border/30 bg-background py-8 mt-16">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm font-mono text-muted-foreground">
          &copy; {new Date().getFullYear()} Book Notes. A personal reading journal.
        </p>
        <p className="text-sm font-mono text-muted-foreground">
          Built with intent.
        </p>
      </div>
    </footer>
  );
}
