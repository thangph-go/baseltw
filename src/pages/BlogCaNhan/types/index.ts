export type PostStatus = 'draft' | 'published';

export interface ITag {
  id: string;
  name: string;
  slug: string;
}

export interface IAuthor {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  skills: string[];
}

export interface IPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage: string;
  tags: string[];
  authorId: string;
  status: PostStatus;
  viewCount: number;
  createdAt: number;
  updatedAt: number;
}