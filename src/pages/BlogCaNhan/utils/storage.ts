import { IPost, ITag, IAuthor } from '../types';
import { mockPosts, mockTags, mockAuthor } from './mockData';
import { generateId } from './helpers';

const POSTS_KEY = 'blog_posts';
const TAGS_KEY = 'blog_tags';
const AUTHOR_KEY = 'blog_author';

const delay = (ms: number = 200) => new Promise(resolve => setTimeout(resolve, ms));

export const initializeStorage = () => {
  if (!localStorage.getItem(POSTS_KEY)) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(mockPosts));
  }
  if (!localStorage.getItem(TAGS_KEY)) {
    localStorage.setItem(TAGS_KEY, JSON.stringify(mockTags));
  }
  if (!localStorage.getItem(AUTHOR_KEY)) {
    localStorage.setItem(AUTHOR_KEY, JSON.stringify(mockAuthor));
  }
};

export const getPosts = async (): Promise<IPost[]> => {
  await delay();
  const data = localStorage.getItem(POSTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const getPostBySlug = async (slug: string): Promise<IPost | undefined> => {
  await delay();
  const posts = await getPosts();
  return posts.find(p => p.slug === slug);
};

export const createPost = async (postData: Omit<IPost, 'id' | 'viewCount' | 'createdAt' | 'updatedAt'>): Promise<IPost> => {
  await delay();
  const posts = await getPosts();
  
  const newPost: IPost = {
    ...postData,
    id: generateId(),
    viewCount: 0,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  
  localStorage.setItem(POSTS_KEY, JSON.stringify([newPost, ...posts]));
  return newPost;
};

export const updatePost = async (id: string, postData: Partial<IPost>): Promise<IPost> => {
  await delay();
  const posts = await getPosts();
  let updatedPost: IPost | null = null;

  const newPosts = posts.map(post => {
    if (post.id === id) {
      updatedPost = { ...post, ...postData, updatedAt: Date.now() };
      return updatedPost;
    }
    return post;
  });

  if (!updatedPost) throw new Error('Không tìm thấy bài viết');
  
  localStorage.setItem(POSTS_KEY, JSON.stringify(newPosts));
  return updatedPost;
};

export const deletePost = async (id: string): Promise<void> => {
  await delay();
  const posts = await getPosts();
  const newPosts = posts.filter(post => post.id !== id);
  localStorage.setItem(POSTS_KEY, JSON.stringify(newPosts));
};

export const incrementViewCount = async (id: string): Promise<void> => {
  const posts = await getPosts();
  const newPosts = posts.map(post => 
    post.id === id ? { ...post, viewCount: post.viewCount + 1 } : post
  );
  localStorage.setItem(POSTS_KEY, JSON.stringify(newPosts));
};

export const getTags = async (): Promise<ITag[]> => {
  await delay();
  const data = localStorage.getItem(TAGS_KEY);
  return data ? JSON.parse(data) : [];
};

export const createTag = async (tagData: Omit<ITag, 'id'>): Promise<ITag> => {
  await delay();
  const tags = await getTags();
  const newTag: ITag = { ...tagData, id: generateId() };
  localStorage.setItem(TAGS_KEY, JSON.stringify([...tags, newTag]));
  return newTag;
};

export const deleteTag = async (id: string): Promise<void> => {
  await delay();
  const tags = await getTags();
  const newTags = tags.filter(tag => tag.id !== id);
  localStorage.setItem(TAGS_KEY, JSON.stringify(newTags));
};

export const getAuthor = async (): Promise<IAuthor> => {
  await delay();
  const data = localStorage.getItem(AUTHOR_KEY);
  return data ? JSON.parse(data) : mockAuthor;
};