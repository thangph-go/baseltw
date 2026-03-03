import React from "react";
import { Layout, Tabs, Typography } from "antd";
import SubjectManager from "./components/SubjectManager";
import StudySession from "./components/StudySession";
import GoalManager from "./components/GoalManager";

const { Header, Content } = Layout;
const { Title } = Typography;
const { TabPane } = Tabs;

const App = () => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header         style={{
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
        }}>
        <Title
          level={3}
        >
          Quản lý tiến độ học tập
        </Title>
      </Header>

      <Content style={{ padding: 24 }}>
        <Tabs defaultActiveKey="1" type="card">
          <TabPane tab="Môn học" key="1">
            <SubjectManager />
          </TabPane>

          <TabPane tab="Lịch học" key="2">
            <StudySession />
          </TabPane>

          <TabPane tab="Mục tiêu tháng" key="3">
            <GoalManager />
          </TabPane>
        </Tabs>
      </Content>
    </Layout>
  );
};

export default App;