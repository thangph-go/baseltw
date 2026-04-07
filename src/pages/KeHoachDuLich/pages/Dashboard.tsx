import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Typography } from 'antd';
import { getItinerary, getDestinations } from '../utils/localStorage';
import { Destination, ItineraryItem } from '../types';
import { formatVND } from '../utils/formatters';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);

  useEffect(() => {
    setDestinations(getDestinations());
    setItinerary(getItinerary());
  }, []);

  const totalRevenue = itinerary.reduce((sum, item) => sum + item.costs.food + item.costs.accommodation + item.costs.transport, 0);

  return (
    <div>
      <Title level={2}>Thống kê tổng quan</Title>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title="Tổng số điểm đến" value={destinations.length} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Lượt lên lịch trình" value={itinerary.length} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Tổng chi tiêu dự tính" value={totalRevenue} formatter={(val) => formatVND(Number(val))} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;