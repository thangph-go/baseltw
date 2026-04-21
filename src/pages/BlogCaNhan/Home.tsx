import React, { useState, useEffect } from 'react';
import { Input, Card, Row, Col, Pagination, Tag, Typography, Empty } from 'antd';
import moment from 'moment';
import { IPost } from '../types';
import { getPosts } from './utils/storage';
import { useDebounce } from './utils/helpers';

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;
const PAGE_SIZE = 9;

interface HomeProps {
  onNavigate: (slug: string) => void; 
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      const data = await getPosts();
      setPosts(data);
      setLoading(false);
    };
    loadPosts();
  }, []);

  const filteredPosts = posts.filter((post) => {
    const isPublished = post.status === 'published';
    const matchSearch = post.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
    const matchTag = selectedTag ? post.tags.includes(selectedTag) : true;
    return isPublished && matchSearch && matchTag;
  });

  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <header style={{ marginBottom: 32, textAlign: 'center' }}>
        <Title level={2}>Blog Cá Nhân</Title>
        <Search
          placeholder="Tìm kiếm bài viết theo tiêu đề..."
          allowClear
          enterButton
          size="large"
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          style={{ maxWidth: 600, margin: '20px auto' }}
        />
        
        {selectedTag && (
          <div style={{ marginTop: 10 }}>
            <Text>Đang lọc theo thẻ: </Text>
            <Tag closable color="blue" onClose={() => setSelectedTag(null)}>
              {selectedTag}
            </Tag>
          </div>
        )}
      </header>

      {filteredPosts.length > 0 ? (
        <>
          <Row gutter={[24, 24]}>
            {paginatedPosts.map((post) => (
              <Col xs={24} sm={12} md={8} key={post.id}>
                <Card
                  hoverable
                  loading={loading}
                  cover={
                    <img 
                      alt={post.title} 
                      src={post.coverImage || 'https://via.placeholder.com/400x200?text=No+Image'} 
                      style={{ height: 200, objectFit: 'cover' }}
                    />
                  }
                  onClick={() => onNavigate(post.slug)}
                >
                  <div style={{ marginBottom: 8 }}>
                    <Text type="secondary" size="small">
                      {moment(post.createdAt).format('DD/MM/YYYY')} • {post.viewCount} lượt xem
                    </Text>
                  </div>
                  
                  <Card.Meta 
                    title={<span style={{ fontSize: 18 }}>{post.title}</span>} 
                    description={
                      <Paragraph ellipsis={{ rows: 2 }} type="secondary">
                        {post.summary}
                      </Paragraph>
                    } 
                  />

                  <div style={{ marginTop: 16 }} onClick={(e) => e.stopPropagation()}>
                    {post.tags.map((tag) => (
                      <Tag 
                        color={selectedTag === tag ? "volcano" : "blue"} 
                        key={tag} 
                        style={{ cursor: 'pointer', marginBottom: 4 }}
                        onClick={() => {
                          setSelectedTag(tag);
                          setCurrentPage(1);
                        }}
                      >
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          <div style={{ textAlign: 'center', marginTop: 48, marginBottom: 24 }}>
            <Pagination
              current={currentPage}
              total={filteredPosts.length}
              pageSize={PAGE_SIZE}
              onChange={(page) => {
                setCurrentPage(page);
                window.scrollTo(0, 0);
              }}
              showSizeChanger={false}
            />
          </div>
        </>
      ) : (
        <Empty description="Không tìm thấy bài viết nào" style={{ margin: '100px 0' }} />
      )}
    </div>
  );
};

export default Home;