import React, { useEffect, useState } from 'react';
import { Alert, Button, Card, Col, Input, InputNumber, Progress, Row, Space, Statistic, Typography } from 'antd';
import { Pie } from '@ant-design/charts';
import type { ItineraryItem } from '../types';
import { formatVND } from '../utils/formatters';
import { getItinerary, getMaxBudget, saveMaxBudget } from '../utils/localStorage';

const { Text } = Typography;

const Budget: React.FC = () => {
	const [budget, setBudget] = useState<number>(0);
	const [inputBudget, setInputBudget] = useState<number>(0);
	const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);

	useEffect(() => {
		const savedBudget = getMaxBudget();
		setBudget(savedBudget);
		setInputBudget(savedBudget);
		setItinerary(getItinerary());
	}, []);

	const handleUpdateBudget = () => {
		setBudget(inputBudget);
		saveMaxBudget(inputBudget);
	};

	const totalFood = itinerary.reduce((sum, item) => sum + item.costs.food, 0);
	const totalAccommodation = itinerary.reduce((sum, item) => sum + item.costs.accommodation, 0);
	const totalTransport = itinerary.reduce((sum, item) => sum + item.costs.transport, 0);
	const totalSpent = totalFood + totalAccommodation + totalTransport;
	const usedPercent = budget ? Math.min(Math.round((totalSpent / budget) * 100), 100) : 0;

	const chartData = [
		{ type: 'Ăn uống', value: totalFood },
		{ type: 'Lưu trú', value: totalAccommodation },
		{ type: 'Di chuyển', value: totalTransport },
	].filter((item) => item.value > 0);

	const config = {
		appendPadding: 10,
		data: chartData,
		angleField: 'value',
		colorField: 'type',
		radius: 0.8,
		label: {
			type: 'outer',
			content: '{name}: {percentage}',
		},
		tooltip: {
			formatter: (datum: any) => ({
				name: datum.type,
				value: formatVND(datum.value),
			}),
		},
		interactions: [{ type: 'element-active' }],
	};

	return (
		<Space direction='vertical' size={16} style={{ width: '100%' }}>
			<Row gutter={[16, 16]}>
				<Col xs={24} lg={12}>
					<Card>
						<Statistic title='Ngân sách tối đa' value={budget} formatter={(value) => formatVND(Number(value))} />
						<Input.Group compact style={{ marginTop: 16 }}>
							<InputNumber
								min={0}
								style={{ width: 'calc(100% - 96px)' }}
								value={inputBudget}
								onChange={(value) => setInputBudget(value || 0)}
							/>
							<Button type='primary' onClick={handleUpdateBudget}>
								Cập nhật
							</Button>
						</Input.Group>
					</Card>
				</Col>
				<Col xs={24} lg={12}>
					<Card>
						<Statistic
							title='Tổng chi phí dự kiến'
							value={totalSpent}
							formatter={(value) => formatVND(Number(value))}
							valueStyle={{ color: totalSpent > budget ? '#cf1322' : '#3f8600' }}
						/>
						<Progress percent={usedPercent} status={totalSpent > budget ? 'exception' : 'active'} style={{ marginTop: 16 }} />
					</Card>
				</Col>
			</Row>

			{totalSpent > budget && budget > 0 ? (
				<Alert message='Cảnh báo: Chi phí dự kiến đã vượt quá ngân sách.' type='error' showIcon />
			) : null}

			<Row gutter={[16, 16]}>
				<Col xs={24} xl={16}>
					<Card title='Phân bổ ngân sách'>
						{chartData.length ? (
							<div style={{ width: '100%', height: 360 }}>
								<Pie {...config} />
							</div>
						) : (
							<Text type='secondary'>Chưa có dữ liệu lịch trình để tính ngân sách.</Text>
						)}
					</Card>
				</Col>
				<Col xs={24} xl={8}>
					<Card title='Theo hạng mục'>
						<Space direction='vertical' size={16} style={{ width: '100%' }}>
							<Statistic title='Ăn uống' value={totalFood} formatter={(value) => formatVND(Number(value))} />
							<Statistic title='Lưu trú' value={totalAccommodation} formatter={(value) => formatVND(Number(value))} />
							<Statistic title='Di chuyển' value={totalTransport} formatter={(value) => formatVND(Number(value))} />
						</Space>
					</Card>
				</Col>
			</Row>
		</Space>
	);
};

export default Budget;
