import React, { useState, useEffect } from 'react';
import { Card, Avatar, Typography, Divider, Tag, Space, Button, Spin, Row, Col } from 'antd';
import { 
  GithubOutlined, 
  LinkedinOutlined, 
  FacebookOutlined, 
  UserOutlined,
  MailOutlined
} from '@ant-design/icons';
import { IAuthor } from '../types';
import { getAuthor } from '../utils/storage';

const { Title, Paragraph, Text } = Typography;

const About: React.FC = () => {
  const [author, setAuthor] = useState<IAuthor | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAuthorInfo = async () => {
      setLoading(true);
      try {
        const data = await getAuthor();
        setAuthor(data);
      } catch (error) {
        console.error("Lỗi khi tải thông tin tác giả:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthorInfo();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px' }}>
        <Spin size="large" tip="Đang tải thông tin..." />
      </div>
    );
  }

  if (!author) {
    return (
      <div style={{ textAlign: 'center', padding: '100px' }}>
        <Title level={4}>Không tìm thấy thông tin tác giả.</Title>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '24px' }}>
      <Card
        style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
        bodyStyle={{ padding: 0 }}
      >
        <div style={{ height: 160, background: 'linear-gradient(90deg, #1890ff 0%, #722ed1 100%)' }} />

        <div style={{ padding: '0 32px 32px', textAlign: 'center', marginTop: -64 }}>
          <Avatar 
            size={128} 
            src={author.avatar} 
            icon={<UserOutlined />} 
            style={{ 
              border: '4px solid white', 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              backgroundColor: '#fff'
            }} 
          />
          
          <Title level={2} style={{ marginTop: 16, marginBottom: 8 }}>
            {author.name}
          </Title>
          <Paragraph style={{ fontSize: 16, color: '#595959', maxWidth: 600, margin: '0 auto' }}>
            {author.bio}
          </Paragraph>

          <Divider dashed />

          <div style={{ marginBottom: 24 }}>
            <Title level={4} style={{ marginBottom: 16 }}>Kỹ năng & Công nghệ</Title>
            <Space size={[0, 8]} wrap justify="center">
              {author.skills.map(skill => (
                <Tag color="cyan" key={skill} style={{ padding: '4px 12px', fontSize: 14 }}>
                  {skill}
                </Tag>
              ))}
            </Space>
          </div>

          <Divider dashed />

          <div>
            <Title level={4} style={{ marginBottom: 16 }}>Kết nối với tôi</Title>
            <Space size="middle" wrap justify="center">
              {author.socialLinks?.github && (
                <Button 
                  type="default" 
                  shape="round" 
                  icon={<GithubOutlined />} 
                  size="large"
                  href={author.socialLinks.github}
                  target="_blank"
                >
                  GitHub
                </Button>
              )}
              
              {author.socialLinks?.linkedin && (
                <Button 
                  type="primary" 
                  shape="round" 
                  icon={<LinkedinOutlined />} 
                  size="large"
                  style={{ background: '#0077b5', borderColor: '#0077b5' }}
                  href={author.socialLinks.linkedin}
                  target="_blank"
                >
                  LinkedIn
                </Button>
              )}


              {author.socialLinks?.facebook && (
                <Button 
                  type="primary" 
                  shape="round" 
                  icon={<FacebookOutlined />} 
                  size="large"
                  style={{ background: '#1877F2', borderColor: '#1877F2' }}
                  // @ts-ignore
                  href={author.socialLinks.facebook}
                  target="_blank"
                >
                  Facebook
                </Button>
              )}

              <Button 
                type="default" 
                shape="round" 
                icon={<MailOutlined />} 
                size="large"
                href="mailto:contact@example.com"
              >
                Email
              </Button>
            </Space>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default About;