import React, { useState } from 'react';
import { Space, Switch, Tabs, Typography } from 'antd';
import Home from './pages/Home';
import Itinerary from './pages/Itinerary';
import Budget from './pages/Budget';
import Dashboard from './pages/Dashboard';
import ManageDestinations from './pages/ManageDestinations';

const { TabPane } = Tabs;
const { Text, Title } = Typography;

const App: React.FC = () => {
	const [activeTab, setActiveTab] = useState<string>('home');
	const [isAdminMode, setIsAdminMode] = useState<boolean>(false);

	const handleModeChange = (checked: boolean) => {
		setIsAdminMode(checked);
		setActiveTab(checked ? 'dashboard' : 'home');
	};

	return (
		<div style={{ padding: 24 }}>
			<Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 12 }} align='center'>
				<Title level={3} style={{ marginBottom: 0 }}>
					Kế hoạch du lịch
				</Title>
				<Space>
					<Text>Chế độ quản trị</Text>
					<Switch checked={isAdminMode} onChange={handleModeChange} />
				</Space>
			</Space>

			<Tabs activeKey={activeTab} onChange={setActiveTab}>
				{isAdminMode ? (
					<>
						<TabPane tab='Thống kê' key='dashboard'>
							<Dashboard />
						</TabPane>
						<TabPane tab='Quản lý điểm đến' key='manage'>
							<ManageDestinations />
						</TabPane>
					</>
				) : (
					<>
						<TabPane tab='Khám phá' key='home'>
							<Home />
						</TabPane>
						<TabPane tab='Lịch trình' key='itinerary'>
							<Itinerary />
						</TabPane>
						<TabPane tab='Ngân sách' key='budget'>
							<Budget />
						</TabPane>
					</>
				)}
			</Tabs>
		</div>
	);
};

export default App;
