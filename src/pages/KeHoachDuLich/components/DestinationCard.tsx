import React from 'react';
import { Card, Rate, Tag, Typography } from 'antd';
import { Destination } from '../types';
import { formatVND } from '../utils/formatters';

const { Title, Text } = Typography;
const { Meta } = Card;

interface Props {
  destination: Destination;
  extra?: React.ReactNode;
}

const DestinationCard: React.FC<Props> = ({ destination, extra }) => {
  const totalCost = destination.costs.food + destination.costs.accommodation + destination.costs.transport;

  return (
    <Card
      hoverable
      cover={<img alt={destination.name} src={destination.imageUrl} style={{ height: 200, objectFit: 'cover' }} />}
      actions={extra ? [extra] : []}
    >
      <Meta
        title={<Title level={5}>{destination.name}</Title>}
        description={
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Text type="secondary">{destination.location}</Text>
            <div>
              <Tag color="blue">{destination.type.toUpperCase()}</Tag>
              <Text strong>{formatVND(totalCost)}</Text>
            </div>
            <Rate disabled defaultValue={destination.rating} style={{ fontSize: 14 }} />
          </div>
        }
      />
    </Card>
  );
};

export default DestinationCard;