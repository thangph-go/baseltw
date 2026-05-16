import React, { useEffect, useMemo, useState } from 'react';
import { Card, Col, Empty, Row, Select, Space, Typography } from 'antd';
import DestinationCard from '../components/DestinationCard';
import { getDestinations } from '../utils/localStorage';
import type { Destination } from '../types';

const { Option } = Select;
const { Text } = Typography;

const Home: React.FC = () => {
	const [destinations, setDestinations] = useState<Destination[]>([]);
	const [typeFilter, setTypeFilter] = useState<string>('all');
	const [sortOrder, setSortOrder] = useState<string>('rating');

	useEffect(() => {
		setDestinations(getDestinations());
	}, []);

	const filteredData = useMemo(() => {
		let result = [...destinations];
		if (typeFilter !== 'all') {
			result = result.filter((item) => item.type === typeFilter);
		}

		if (sortOrder === 'price_asc') {
			result.sort(
				(a, b) =>
					a.costs.food +
					a.costs.accommodation +
					a.costs.transport -
					(b.costs.food + b.costs.accommodation + b.costs.transport),
			);
		} else if (sortOrder === 'price_desc') {
			result.sort(
				(a, b) =>
					b.costs.food +
					b.costs.accommodation +
					b.costs.transport -
					(a.costs.food + a.costs.accommodation + a.costs.transport),
			);
		} else {
			result.sort((a, b) => b.rating - a.rating);
		}

		return result;
	}, [destinations, sortOrder, typeFilter]);

	return (
		<Space direction='vertical' size={16} style={{ width: '100%' }}>
			<Card>
				<Row gutter={[16, 16]} align='middle'>
					<Col xs={24} md={8}>
						<Text strong>Loại hình</Text>
						<Select value={typeFilter} onChange={setTypeFilter} style={{ width: '100%', marginTop: 8 }}>
							<Option value='all'>Tất cả loại hình</Option>
							<Option value='beach'>Biển</Option>
							<Option value='mountain'>Núi</Option>
							<Option value='city'>Thành phố</Option>
						</Select>
					</Col>
					<Col xs={24} md={8}>
						<Text strong>Sắp xếp</Text>
						<Select value={sortOrder} onChange={setSortOrder} style={{ width: '100%', marginTop: 8 }}>
							<Option value='rating'>Đánh giá cao nhất</Option>
							<Option value='price_asc'>Giá tăng dần</Option>
							<Option value='price_desc'>Giá giảm dần</Option>
						</Select>
					</Col>
					<Col xs={24} md={8}>
						<Text type='secondary'>Hiển thị {filteredData.length} điểm đến phù hợp</Text>
					</Col>
				</Row>
			</Card>

			{filteredData.length ? (
				<Row gutter={[16, 16]}>
					{filteredData.map((destination) => (
						<Col xs={24} sm={12} xl={8} xxl={6} key={destination.id}>
							<DestinationCard destination={destination} />
						</Col>
					))}
				</Row>
			) : (
				<Card>
					<Empty description='Không có điểm đến phù hợp' />
				</Card>
			)}
		</Space>
	);
};

export default Home;
