import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation, Link } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { useCreatePost, getListPostsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  year: z.coerce
    .number({ invalid_type_error: "Enter a valid year" })
    .int()
    .min(1000, "Enter a valid year")
    .max(new Date().getFullYear() + 1, "Enter a valid year"),
  image: z
    .string()
    .trim()
    .url("Enter a valid image URL")
    .optional()
    .or(z.literal("")),
  dek: z.string().min(1, "A short summary is required"),
  caricatureCaption: z.string().min(1, "A caption is required"),
  takeaways: z
    .string()
    .min(1, "Add at least one takeaway")
    .transform((value) =>
      value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    )
    .refine((lines) => lines.length > 0, "Add at least one takeaway"),
});

type FormValues = z.input<typeof formSchema>;

export default function NewPost() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const createPost = useCreatePost();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      author: "",
      year: undefined,
      image: "",
      dek: "",
      caricatureCaption: "",
      takeaways: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    // react-hook-form + zodResolver validates `values` against `formSchema`
    // before calling this handler, so `values` here already reflects the
    // schema's *output* type (e.g. `takeaways` is a string[]) even though
    // TypeScript still types it as the input shape.
    const parsed = values as unknown as z.output<typeof formSchema>;

    try {
      const created = await createPost.mutateAsync({
        data: {
          title: parsed.title,
          author: parsed.author,
          year: parsed.year,
          image: parsed.image || undefined,
          dek: parsed.dek,
          caricatureCaption: parsed.caricatureCaption,
          takeaways: parsed.takeaways,
        },
      });

      await queryClient.invalidateQueries({ queryKey: getListPostsQueryKey() });

      toast({
        title: "Book added",
        description: `"${created.title}" is now part of the collection.`,
      });

      navigate(`/books/${created.slug}`);
    } catch (error) {
      toast({
        title: "Couldn't add this book",
        description: error instanceof Error ? error.message : "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  });

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-2xl">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
          Add a Book Note.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Share notes on a book you've read. It will appear in the collection right away.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Liar's Poker" {...field} data-testid="input-title" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="author"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Author</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Michael Lewis" {...field} data-testid="input-author" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Publication Year</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="e.g. 1989"
                    {...field}
                    value={field.value ?? ""}
                    data-testid="input-year"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="image"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cover Image URL (optional)</FormLabel>
                <FormControl>
                  <Input placeholder="https://..." {...field} data-testid="input-image" />
                </FormControl>
                <FormDescription>
                  Leave blank and a placeholder cover will be generated for this post.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dek"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Short Summary</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="One or two sentences describing the book."
                    rows={3}
                    {...field}
                    data-testid="input-dek"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="caricatureCaption"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Image Caption</FormLabel>
                <FormControl>
                  <Input placeholder="A caption for the featured image." {...field} data-testid="input-caption" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="takeaways"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Key Takeaways</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder={"One takeaway per line."}
                    rows={8}
                    {...field}
                    data-testid="input-takeaways"
                  />
                </FormControl>
                <FormDescription>Write each takeaway on its own line.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center gap-4 pt-4">
            <Button type="submit" disabled={createPost.isPending} data-testid="button-submit">
              {createPost.isPending ? "Adding…" : "Add Book"}
            </Button>
            <Link href="/" className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors">
              Cancel
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
}
