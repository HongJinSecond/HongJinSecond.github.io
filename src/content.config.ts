import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 项目：src/content/projects/*.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(), // 封面图，如 /images/projects/xxx.png（放 public/ 下）
    repo: z.string().url().optional(),
    link: z.string().url().optional(),
  }),
});

// 论文：src/content/papers/*.md
const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    venue: z.string().optional(), // 发表 venue / 阅读笔记来源
    tags: z.array(z.string()).default([]),
    pdf: z.string().url().optional(),
    bibtex: z.string().optional(),
  }),
});

// 其他文章：src/content/posts/*.md
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
  }),
});

// 获奖：src/content/awards/*.md（图片 + 概述 + 获奖时间）
const awards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/awards' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(), // 获奖时间
    cover: z.string().optional(), // 奖项图片，如 /images/awards/xxx.jpg
  }),
});

export const collections = { projects, papers, posts, awards };
