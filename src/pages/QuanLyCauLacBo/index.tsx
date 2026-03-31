import { Tabs } from "antd";
import 'antd/dist/antd.css';
import ClubList from './pages/clubs/ClubList';
import RegistrationList from './pages/registrations/RegistrationList';
import MemberList from './pages/members/MemberList';
import Dashboard from './pages/reports/Dashboard';
import { seedIfEmpty } from './utils/seedData';

seedIfEmpty();

const { TabPane } = Tabs;

export default function App() {
  return (
    <Tabs defaultActiveKey="1" style={{ padding: '0 16px' }}>
      <TabPane tab="Câu lạc bộ" key="1">
        <ClubList />
      </TabPane>

      <TabPane tab="Đơn đăng ký" key="2">
        <RegistrationList />
      </TabPane>

      <TabPane tab="Thành viên" key="3">
        <MemberList />
      </TabPane>

      <TabPane tab="Báo cáo" key="4">
        <Dashboard />
      </TabPane>
    </Tabs>
  );
}