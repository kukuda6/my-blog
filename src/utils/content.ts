import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Project = CollectionEntry<'projects'>;
export type Note = CollectionEntry<'notes'>;

const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.valueOf() - a.data.date.valueOf();

/** 已发布的文章（draft 为 true 的草稿不会出现在任何页面） */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort(byDateDesc);
}

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort(byDateDesc);
}

export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection('notes');
  return notes.sort(byDateDesc);
}

export interface TagCount {
  tag: string;
  count: number;
}

/** 统计文章和日志里出现过的标签 */
export function collectTags(posts: Post[], notes: Note[]): TagCount[] {
  const counts = new Map<string, number>();
  const add = (tags: string[]) => {
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  };
  posts.forEach((post) => add(post.data.tags));
  notes.forEach((note) => add(note.data.tags));
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'));
}
