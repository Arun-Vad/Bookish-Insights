import { Router, type IRouter } from "express";
import { db, postsTable, insertPostSchema } from "@workspace/db";
import { desc } from "drizzle-orm";
import { CreatePostBody } from "@workspace/api-zod";

const router: IRouter = Router();

function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

router.get("/posts", async (_req, res) => {
  const posts = await db
    .select()
    .from(postsTable)
    .orderBy(desc(postsTable.createdAt));
  res.json(
    posts.map((post) => ({
      ...post,
      createdAt: post.createdAt.toISOString(),
    })),
  );
});

router.post("/posts", async (req, res) => {
  const parsed = CreatePostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.issues[0]?.message ?? "Invalid post data" });
    return;
  }

  const data = insertPostSchema.parse(parsed.data);

  const baseSlug = slugify(data.title) || "post";
  let slug = baseSlug;
  let attempt = 1;
  while (await db.query.postsTable.findFirst({ where: (p, { eq }) => eq(p.slug, slug) })) {
    attempt += 1;
    slug = `${baseSlug}-${attempt}`;
  }

  const [created] = await db
    .insert(postsTable)
    .values({ ...data, slug })
    .returning();

  res.status(201).json({
    ...created,
    createdAt: created.createdAt.toISOString(),
  });
});

export default router;
