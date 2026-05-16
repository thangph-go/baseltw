import React from 'react';
import { Card, Rate, Space, Tag, Typography } from 'antd';
import type { Destination } from '../types';
import { formatVND } from '../utils/formatters';
import { DESTINATION_TYPE_COLORS, DESTINATION_TYPE_LABELS } from '../constants';

const { Meta } = Card;
const { Paragraph, Text } = Typography;

interface Props {
	destination: Destination;
	extra?: React.ReactNode;
}

const DestinationCard: React.FC<Props> = ({ destination, extra }) => {
	const totalCost = destination.costs.food + destination.costs.accommodation + destination.costs.transport;

	return (
		<Card
			hoverable
			cover={
				<img
					alt={destination.name}
					src={destination.imageUrl}
					style={{ width: '100%', height: 180, objectFit: 'cover' }}
				/>
			}
			actions={extra ? [extra] : []}
			bodyStyle={{ minHeight: 190 }}
		>
			<Meta
				title={destination.name}
				description={
					<Space direction='vertical' size={8} style={{ width: '100%' }}>
						<Text type='secondary'>{destination.location}</Text>
						<Space wrap>
							<Tag color={DESTINATION_TYPE_COLORS[destination.type]}>{DESTINATION_TYPE_LABELS[destination.type]}</Tag>
							<Text strong>{formatVND(totalCost)}</Text>
						</Space>
						<Rate disabled allowHalf value={destination.rating} style={{ fontSize: 14 }} />
						<Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 0 }}>
							{destination.description}
						</Paragraph>
					</Space>
				}
			/>
		</Card>
	);
};

export default DestinationCard;
