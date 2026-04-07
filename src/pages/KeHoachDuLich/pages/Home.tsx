import React, { useState, useEffect } from 'react';
import { Row, Col, Select, Typography } from 'antd';
import DestinationCard from '../components/DestinationCard';
import { getDestinations } from '../utils/localStorage';
import type { Destination } from '../types';

const { Title } = Typography;
const { Option } = Select;

const Home: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [filteredData, setFilteredData] = useState<Destination[]>([]);
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<string>('rating');

  useEffect(() => {
    const data = getDestinations();
    setDestinations(data);
    setFilteredData(data);
  }, []);

  useEffect(() => {
    let result = [...destinations];
    if (typeFilter !== 'all') {
      result = result.filter((d) => d.type === typeFilter);
    }
    if (sortOrder === 'price_asc') {
      result.sort((a, b) => (a.costs.food + a.costs.accommodation + a.costs.transport) - (b.costs.food + b.costs.accommodation + b.costs.transport));
    } else if (sortOrder === 'price_desc') {
      result.sort((a, b) => (b.costs.food + b.costs.accommodation + b.costs.transport) - (a.costs.food + a.costs.accommodation + a.costs.transport));
    } else if (sortOrder === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }
    setFilteredData(result);
  }, [typeFilter, sortOrder, destinations]);

  return (
    <div>
      <Title level={2}>Khám phá điểm đến</Title>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Select value={typeFilter} onChange={setTypeFilter} style={{ width: '100%' }}>
            <Option value="all">Tất cả loại hình</Option>
            <Option value="beach">Biển</Option>
            <Option value="mountain">Núi</Option>
            <Option value="city">Thành phố</Option>
          </Select>
        </Col>
        <Col span={8}>
          <Select value={sortOrder} onChange={setSortOrder} style={{ width: '100%' }}>
            <Option value="rating">Đánh giá cao nhất</Option>
            <Option value="price_asc">Giá tăng dần</Option>
            <Option value="price_desc">Giá giảm dần</Option>
          </Select>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        {filteredData.map((dest) => (
          <Col xs={24} sm={12} md={8} lg={6} key={dest.id}>
            <DestinationCard destination={dest} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Home;