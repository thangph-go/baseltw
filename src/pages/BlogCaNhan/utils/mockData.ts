import { IPost, ITag, IAuthor } from '../types';

export const mockTags: ITag[] = [
  { id: Date.now().toString() + '1', name: 'ReactJS', slug: 'reactjs' },
  { id: Date.now().toString() + '2', name: 'TypeScript', slug: 'typescript' },
];

export const mockAuthor: IAuthor = {
  id: 'author1',
  name: 'Nguyễn Văn A',
  avatar: 'https://joeschmoe.io/api/v1/random',
  bio: 'Lập trình viên Frontend đam mê chia sẻ kiến thức.',
  skills: ['React', 'TypeScript', 'Ant Design'],
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
  }
};

export const mockPosts: IPost[] = Array.from({ length: 15 }).map((_, index) => ({
  id: Date.now().toString() + index,
  title: `Bài viết mẫu số ${index + 1}`,
  slug: `bai-viet-mau-so-${index + 1}`,
  summary: 'Đây là đoạn tóm tắt ngắn cho bài viết mẫu này để hiển thị trên Card.',
  content: `## Nội dung bài viết ${index + 1}\n\nĐây là nội dung được viết bằng **Markdown**.`,
  coverImage: `https://picsum.photos/seed/${index}/400/200`,
  tags: index % 2 === 0 ? ['reactjs'] : ['typescript'],
  authorId: 'author1',
  status: 'published',
  viewCount: Math.floor(Math.random() * 100),
  createdAt: Date.now() - index * 86400000,
  updatedAt: Date.now(),
}));