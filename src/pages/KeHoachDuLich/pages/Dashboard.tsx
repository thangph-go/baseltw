import React, { useEffect, useMemo, useState } from 'react';
import { Card, Col, Row, Space, Statistic, Table, Tag } from 'antd';
import ColumnChart from '@/components/Chart/ColumnChart';
import type { Destination, ItineraryItem } from '../types';
import { formatVND } from '../utils/formatters';
import { getDestinations, getItinerary } from '../utils/localStorage';
import { DESTINATION_TYPE_COLORS, DESTINATION_TYPE_LABELS } from '../constants';

const Dashboard: React.FC = () => {
	const [destinations, setDestinations] = useState<Destination[]>([]);
	const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);

	useEffect(() => {
		setDestinations(getDestinations());
		setItinerary(getItinerary());
	}, []);

	const totalRevenue = itinerary.reduce(
		(sum, item) => sum + item.costs.food + item.costs.accommodation + item.costs.transport,
		0,
	);

	const categoryTotals = {
		'Ăn uống': itinerary.reduce((sum, item) => sum + item.costs.food, 0),
		'Lưu trú': itinerary.reduce((sum, item) => sum + item.costs.accommodation, 0),
		'Di chuyển': itinerary.reduce((sum, item) => sum + item.costs.transport, 0),
	};

	const popularDestinations = useMemo(
		() =>
			destinations
				.map((destination) => ({
					...destination,
					count: itinerary.filter((item) => item.id === destination.id).length,
				}))
				.sort((a, b) => b.count - a.count)
				.slice(0, 5),
		[destinations, itinerary],
	);

	const itineraryByMonth = Array.from({ length: 12 }, (_, index) =>
		itinerary.filter((item) => new Date(item.date).getMonth() === index).length,
	);

	return (
		<Space direction='vertical' size={16} style={{ width: '100%' }}>
			<Row gutter={[16, 16]}>
				<Col xs={24} md={8}>
					<Card>
						<Statistic title='Tổng số điểm đến' value={destinations.length} />
					</Card>
				</Col>
				<Col xs={24} md={8}>
					<Card>
						<Statistic title='Lượt lên lịch trình' value={itinerary.length} />
					</Card>
				</Col>
				<Col xs={24} md={8}>
					<Card>
						<Statistic title='Tổng chi tiêu dự tính' value={totalRevenue} formatter={(value) => formatVND(Number(value))} />
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]}>
				<Col xs={24} xl={14}>
					<Card>
						<ColumnChart
							title='Lượt lịch trình theo tháng'
							xAxis={Array.from({ length: 12 }, (_, index) => `T${index + 1}`)}
							yAxis={[itineraryByMonth]}
							yLabel={['Lượt']}
							formatY={(value) => `${value}`}
							height={320}
						/>
					</Card>
				</Col>
				<Col xs={24} xl={10}>
					<Card title='Chi phí theo hạng mục'>
						<Space direction='vertical' size={16} style={{ width: '100%' }}>
							{Object.entries(categoryTotals).map(([label, value]) => (
								<Statistic key={label} title={label} value={value} formatter={(item) => formatVND(Number(item))} />
							))}
						</Space>
					</Card>
				</Col>
			</Row>

			<Card title='Địa điểm phổ biến'>
				<Table
					rowKey='id'
					dataSource={popularDestinations}
					pagination={false}
					columns={[
						{ title: 'Tên điểm đến', dataIndex: 'name' },
						{ title: 'Địa điểm', dataIndex: 'location' },
						{
							title: 'Loại hình',
							dataIndex: 'type',
							render: (type) => <Tag color={DESTINATION_TYPE_COLORS[type]}>{DESTINATION_TYPE_LABELS[type]}</Tag>,
						},
						{ title: 'Số lượt chọn', dataIndex: 'count' },
					]}
				/>
			</Card>
		</Space>
	);
};

export default Dashboard;
