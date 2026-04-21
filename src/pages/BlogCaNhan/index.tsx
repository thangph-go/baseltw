import React, { useState, useEffect } from 'react';
import { Layout, Menu } from 'antd';
import { initializeStorage } from './utils/storage';

import Home from './Home';
import Admin from './Admin';
import PostDetail from './PostDetail';
import About from './About';
const { Header, Content, Footer } = Layout;

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [currentSlug, setCurrentSlug] = useState<string | null>(null);

  useEffect(() => {
    initializeStorage();
  }, []);

  const handleNavigateDetail = (slug: string) => {
    setCurrentSlug(slug);
    setCurrentRoute('detail');
  };

  const handleMenuClick = (e: any) => {
    setCurrentRoute(e.key);
    setCurrentSlug(null);
  };

  return (
    <Layout className="layout" style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
        <div className="logo" style={{ float: 'left', width: 120, fontWeight: 'bold', fontSize: 18 }}>
          My Blog
        </div>
        <Menu 
          theme="light" 
          mode="horizontal" 
          selectedKeys={[currentRoute === 'detail' ? 'home' : currentRoute]} 
          onClick={handleMenuClick}
        >
          <Menu.Item key="home">Trang chủ</Menu.Item>
          <Menu.Item key="about">Giới thiệu</Menu.Item>
          <Menu.Item key="admin">Quản trị</Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: '0 50px', marginTop: 24 }}>
        <div className="site-layout-content" style={{ background: '#fff', padding: 24, minHeight: 400, borderRadius: 8 }}>
          {currentRoute === 'home' && (
            <Home onNavigate={(slug) => {
                setCurrentSlug(slug);
                setCurrentRoute('detail');
            }} />
          )}
          
          {currentRoute === 'detail' && currentSlug && (
            <PostDetail 
              slug={currentSlug} 
              onBack={() => setCurrentRoute('home')} 
              onNavigate={handleNavigateDetail} 
            />
          )}
          
          {currentRoute === 'admin' && <Admin />}
          
          {currentRoute === 'about' && <About />}
        </div>
      </Content>

      <Footer style={{ textAlign: 'center' }}>My Personal Blog ©{new Date().getFullYear()} Created with React & Ant Design</Footer>
    </Layout>
  );
};

export default App;