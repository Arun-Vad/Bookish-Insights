import { useMemo } from "react";
import { useListPosts } from "@workspace/api-client-react";
import { books as staticBooks, type BookPost } from "@/data/books";

export function useBookPosts() {
  const query = useListPosts();

  const posts = useMemo<BookPost[]>(() => {
    const submitted: BookPost[] = (query.data ?? []).map((post) => ({
      slug: post.slug,
      title: post.title,
      author: post.author,
      year: post.year,
      image: post.image ?? undefined,
      dek: post.dek,
      caricatureCaption: post.caricatureCaption,
      takeaways: post.takeaways,
    }));

    return [...staticBooks, ...submitted];
  }, [query.data]);

  return {
    posts,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
