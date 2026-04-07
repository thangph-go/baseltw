import React, { useState } from 'react';
import { Layout, Menu, Switch } from 'antd';
import 'antd/dist/antd.css';

import Home from './pages/Home';
import Itinerary from './pages/Itinerary';
import Budget from './pages/Budget';
import Dashboard from './pages/Dashboard';
import ManageDestinations from './pages/ManageDestinations';

const { Header, Content, Footer } = Layout;

const App: React.FC = () => {
  const [currentMenu, setCurrentMenu] = useState<string>('home');
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);

  const renderContent = () => {
    if (isAdminMode) {
      switch (currentMenu) {
        case 'dashboard':
          return <Dashboard />;
        case 'manage':
          return <ManageDestinations />;
        default:
          return <Dashboard />;
      }
    } else {
      switch (currentMenu) {
        case 'home':
          return <Home />;
        case 'itinerary':
          return <Itinerary />;
        case 'budget':
          return <Budget />;
        default:
          return <Home />;
      }
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', color: 'white', padding: '0 20px' }}>
        <div style={{ fontWeight: 'bold', fontSize: '20px', marginRight: '40px' }}>
          Travel Planner
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[currentMenu]}
          onClick={(e) => setCurrentMenu(e.key)}
          style={{ flex: 1 }}
        >
          {!isAdminMode ? (
            <>
              <Menu.Item key="home">Khám phá</Menu.Item>
              <Menu.Item key="itinerary">Lịch trình</Menu.Item>
              <Menu.Item key="budget">Ngân sách</Menu.Item>
            </>
          ) : (
            <>
              <Menu.Item key="dashboard">Thống kê</Menu.Item>
              <Menu.Item key="manage">Quản lý điểm đến</Menu.Item>
            </>
          )}
        </Menu>
        <div>
          <span style={{ marginRight: 8 }}>Admin Mode</span>
          <Switch
            checked={isAdminMode}
            onChange={(checked) => {
              setIsAdminMode(checked);
              setCurrentMenu(checked ? 'dashboard' : 'home');
            }}
          />
        </div>
      </Header>
      
      <Content style={{ padding: '24px 50px', backgroundColor: '#f0f2f5' }}>
        <div style={{ background: '#fff', padding: 24, minHeight: '80vh', borderRadius: '8px' }}>
          {renderContent()}
        </div>
      </Content>
      
      <Footer style={{ textAlign: 'center' }}>
        Travel Planner ©2026
      </Footer>
    </Layout>
  );
};

export default App;