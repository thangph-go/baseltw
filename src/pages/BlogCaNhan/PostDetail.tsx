import React, { useState, useEffect } from 'react';
import { Typography, Tag, Divider, Avatar, Spin, Button, Row, Col, Card } from 'antd';
import { 
  ArrowLeftOutlined, 
  UserOutlined, 
  EyeOutlined, 
  CalendarOutlined 
} from '@ant-design/icons';
import moment from 'moment';
import ReactMarkdown from 'react-markdown';
import { IPost, IAuthor } from './types';
import { 
  getPostBySlug, 
  getPosts, 
  getAuthor, 
  incrementViewCount 
} from './utils/storage';

const { Title, Paragraph, Text } = Typography;

interface PostDetailProps {
  slug: string;
  onBack: () => void;
  onNavigate: (slug: string) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ slug, onBack, onNavigate }) => {
  const [post, setPost] = useState<IPost | null>(null);
  const [author, setAuthor] = useState<IAuthor | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<IPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPostData = async () => {
      setLoading(true);
      try {
        const currentPost = await getPostBySlug(slug);
        
        if (currentPost) {
          setPost(currentPost);
          
          await incrementViewCount(currentPost.id);

          const [authorData, allPosts] = await Promise.all([
            getAuthor(),
            getPosts()
          ]);
          setAuthor(authorData);

          
          const related = allPosts.filter(p => 
            p.status === 'published' &&
            p.id !== currentPost.id &&
            p.tags.some(tag => currentPost.tags.includes(tag))
          );
          
          setRelatedPosts(related.slice(0, 3));
        }
      } catch (error) {
        console.error("Lỗi khi tải bài viết:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPostData();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px' }}>
        <Spin size="large" tip="Đang tải bài viết..." />
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '100px' }}>
        <Title level={3}>Không tìm thấy bài viết!</Title>
        <Button type="primary" onClick={onBack}>Quay lại trang chủ</Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px' }}>
      <Button 
        type="link" 
        icon={<ArrowLeftOutlined />} 
        onClick={onBack}
        style={{ paddingLeft: 0, marginBottom: 24 }}
      >
        Quay lại danh sách
      </Button>

      {post.coverImage && (
        <img 
          src={post.coverImage} 
          alt={post.title} 
          style={{ width: '100%', height: 'auto', maxHeight: 400, objectFit: 'cover', borderRadius: 8, marginBottom: 24 }} 
        />
      )}

      <Title level={1}>{post.title}</Title>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Avatar src={author?.avatar} icon={<UserOutlined />} />
          <Text strong>{author?.name}</Text>
        </div>
        <Divider type="vertical" />
        <Text type="secondary"><CalendarOutlined style={{ marginRight: 4 }}/> {moment(post.createdAt).format('DD/MM/YYYY')}</Text>
        <Divider type="vertical" />
        <Text type="secondary"><EyeOutlined style={{ marginRight: 4 }}/> {post.viewCount + 1} lượt xem</Text> 
      </div>

      <div style={{ marginBottom: 24 }}>
        {post.tags.map(tag => (
          <Tag color="blue" key={tag}>{tag}</Tag>
        ))}
      </div>

      <div className="markdown-body" style={{ fontSize: '16px', lineHeight: '1.8' }}>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <Divider style={{ margin: '48px 0' }} />

      <div style={{ display: 'flex', gap: '16px', background: '#f5f5f5', padding: '24px', borderRadius: '8px' }}>
        <Avatar size={64} src={author?.avatar} icon={<UserOutlined />} />
        <div>
          <Title level={5} style={{ marginTop: 0 }}>Được viết bởi {author?.name}</Title>
          <Paragraph style={{ marginBottom: 0 }}>{author?.bio}</Paragraph>
        </div>
      </div>

      <Divider style={{ margin: '48px 0' }} />

      {relatedPosts.length > 0 && (
        <div>
          <Title level={3} style={{ marginBottom: 24 }}>Bài viết liên quan</Title>
          <Row gutter={[16, 16]}>
            {relatedPosts.map(related => (
              <Col xs={24} sm={12} md={8} key={related.id}>
                <Card
                  hoverable
                  cover={<img alt={related.title} src={related.coverImage} style={{ height: 150, objectFit: 'cover' }} />}
                  onClick={() => onNavigate(related.slug)}
                >
                  <Card.Meta 
                    title={related.title} 
                    description={
                      <Text type="secondary">
                        <CalendarOutlined style={{ marginRight: 4 }}/> 
                        {moment(related.createdAt).format('DD/MM/YYYY')}
                      </Text>
                    } 
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}
    </div>
  );
};

export default PostDetail;