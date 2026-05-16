import React, { useEffect, useMemo, useState } from 'react';
import { Button, Card, Col, DatePicker, Empty, List, Row, Space, Statistic, Tag, Typography } from 'antd';
import moment from 'moment';
import DestinationCard from '../components/DestinationCard';
import { DESTINATION_TYPE_COLORS, DESTINATION_TYPE_LABELS } from '../constants';
import type { Destination, ItineraryItem } from '../types';
import { formatVND } from '../utils/formatters';
import { getDestinations, getItinerary, saveItinerary } from '../utils/localStorage';

const { Text } = Typography;

const Itinerary: React.FC = () => {
	const [destinations, setDestinations] = useState<Destination[]>([]);
	const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
	const [selectedDate, setSelectedDate] = useState<string>(moment().format('YYYY-MM-DD'));

	useEffect(() => {
		setDestinations(getDestinations());
		setItinerary(getItinerary());
	}, []);

	const selectedDateItems = useMemo(
		() => itinerary.filter((item) => item.date === selectedDate),
		[itinerary, selectedDate],
	);

	const totalCost = selectedDateItems.reduce(
		(sum, item) => sum + item.costs.food + item.costs.accommodation + item.costs.transport,
		0,
	);
	const visitMinutes = selectedDateItems.reduce((sum, item) => sum + item.visitDuration, 0);
	const travelMinutes = Math.max(selectedDateItems.length - 1, 0) * 45;

	const saveUpdatedItinerary = (updated: ItineraryItem[]) => {
		setItinerary(updated);
		saveItinerary(updated);
	};

	const handleAdd = (destination: Destination) => {
		const newItem: ItineraryItem = {
			...destination,
			itineraryId: Date.now().toString(),
			date: selectedDate,
		};

		saveUpdatedItinerary([...itinerary, newItem]);
	};

	const handleRemove = (id: string) => {
		saveUpdatedItinerary(itinerary.filter((item) => item.itineraryId !== id));
	};

	const moveItem = (index: number, direction: 'up' | 'down') => {
		const fullIndex = itinerary.findIndex((item) => item.itineraryId === selectedDateItems[index].itineraryId);
		const swapItem = selectedDateItems[direction === 'up' ? index - 1 : index + 1];
		if (!swapItem) return;

		const swapIndex = itinerary.findIndex((item) => item.itineraryId === swapItem.itineraryId);
		const updated = [...itinerary];
		[updated[fullIndex], updated[swapIndex]] = [updated[swapIndex], updated[fullIndex]];
		saveUpdatedItinerary(updated);
	};

	return (
		<Row gutter={[16, 16]}>
			<Col xs={24} xl={14}>
				<Card title='Danh sách điểm đến'>
					<List
						grid={{ gutter: 16, xs: 1, sm: 2, md: 2, lg: 2, xl: 2, xxl: 3 }}
						dataSource={destinations}
						renderItem={(item) => (
							<List.Item>
								<DestinationCard
									destination={item}
									extra={
										<Button type='primary' onClick={() => handleAdd(item)}>
											Thêm
										</Button>
									}
								/>
							</List.Item>
						)}
					/>
				</Card>
			</Col>

			<Col xs={24} xl={10}>
				<Space direction='vertical' size={16} style={{ width: '100%' }}>
					<Card
						title='Lịch trình của bạn'
						extra={
							<DatePicker
								value={selectedDate ? moment(selectedDate, 'YYYY-MM-DD') : null}
								onChange={(date) => setSelectedDate(date ? date.format('YYYY-MM-DD') : moment().format('YYYY-MM-DD'))}
							/>
						}
					>
						<Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
							<Col xs={24} sm={8}>
								<Statistic title='Điểm đến' value={selectedDateItems.length} />
							</Col>
							<Col xs={24} sm={8}>
								<Statistic title='Thời gian' value={visitMinutes + travelMinutes} suffix='phút' />
							</Col>
							<Col xs={24} sm={8}>
								<Statistic title='Chi phí' value={totalCost} formatter={(value) => formatVND(Number(value))} />
							</Col>
						</Row>

						{selectedDateItems.length ? (
							<List
								itemLayout='horizontal'
								dataSource={selectedDateItems}
								renderItem={(item, index) => (
									<List.Item
										actions={[
											<Button size='small' onClick={() => moveItem(index, 'up')} disabled={index === 0}>
												Lên
											</Button>,
											<Button
												size='small'
												onClick={() => moveItem(index, 'down')}
												disabled={index === selectedDateItems.length - 1}
											>
												Xuống
											</Button>,
											<Button danger size='small' onClick={() => handleRemove(item.itineraryId)}>
												Xóa
											</Button>,
										]}
									>
										<List.Item.Meta
											title={
												<Space wrap>
													<Text strong>{item.name}</Text>
													<Tag color={DESTINATION_TYPE_COLORS[item.type]}>{DESTINATION_TYPE_LABELS[item.type]}</Tag>
												</Space>
											}
											description={`Tham quan ${item.visitDuration} phút, di chuyển dự kiến ${
												index === 0 ? 0 : 45
											} phút`}
										/>
									</List.Item>
								)}
							/>
						) : (
							<Empty description='Chưa có điểm đến trong ngày này' />
						)}
					</Card>
				</Space>
			</Col>
		</Row>
	);
};

export default Itinerary;
