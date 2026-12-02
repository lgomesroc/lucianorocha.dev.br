import { z } from "zod";
import { createArticle, createContactMessage, deleteArticle, listAdminArticles, listCategories, listProjects, listPublishedArticles, updateArticle } from "./db";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";

const articleInput = z.object({
  slug: z.string().min(3).max(180),
  title: z.string().min(3).max(240),
  excerpt: z.string().min(3),
  content: z.string().min(3),
  categoryId: z.number().int().positive().nullable().optional(),
  authorName: z.string().max(160).nullable().optional(),
  status: z.enum(["draft", "published"]).default("draft"),
  seoTitle: z.string().max(240).nullable().optional(),
  seoDescription: z.string().max(320).nullable().optional(),
  coverImage: z.string().max(1000).nullable().optional(),
  sponsored: z.number().int().min(0).max(1).default(0),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  content: router({
    publishedArticles: publicProcedure.input(z.object({ search: z.string().optional() }).optional()).query(({ input }) => listPublishedArticles(input?.search)),
    categories: publicProcedure.query(() => listCategories()),
    projects: publicProcedure.query(() => listProjects()),
  }),
  contact: router({
    create: publicProcedure.input(z.object({ name: z.string().min(2).max(180), email: z.string().email().max(320), subject: z.string().min(2).max(160), message: z.string().min(5).max(10000) })).mutation(({ input }) => createContactMessage(input).then(() => ({ success: true }))),
  }),
  admin: router({
    articles: router({
      list: adminProcedure.query(() => listAdminArticles()),
      create: adminProcedure.input(articleInput).mutation(({ input }) => createArticle({ ...input, categoryId: input.categoryId ?? null, authorName: input.authorName ?? null, seoTitle: input.seoTitle ?? null, seoDescription: input.seoDescription ?? null, coverImage: input.coverImage ?? null })),
      update: adminProcedure.input(z.object({ id: z.number().int().positive(), data: articleInput.partial() })).mutation(({ input }) => updateArticle(input.id, input.data)),
      delete: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(({ input }) => deleteArticle(input.id)),
    }),
    summary: adminProcedure.query(async () => ({ articleCount: (await listAdminArticles()).length, categoryCount: (await listCategories()).length, projectCount: (await listProjects()).length })),
  }),
});

export type AppRouter = typeof appRouter;
