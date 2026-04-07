import React, { useState, useEffect } from 'react';
import { Row, Col, List, Button, Typography, DatePicker } from 'antd';
import { getDestinations, getItinerary, saveItinerary } from '../utils/localStorage';
import type { Destination, ItineraryItem } from '../types';
import DestinationCard from '../components/DestinationCard';
import moment from 'moment';

const { Title } = Typography;

const Itinerary: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(moment().format('YYYY-MM-DD'));

  useEffect(() => {
    setDestinations(getDestinations());
    setItinerary(getItinerary());
  }, []);

  const handleAdd = (dest: Destination) => {
    const newItem: ItineraryItem = {
      ...dest,
      itineraryId: Date.now().toString(),
      date: selectedDate,
    };
    const updated = [...itinerary, newItem];
    setItinerary(updated);
    saveItinerary(updated);
  };

  const handleRemove = (id: string) => {
    const updated = itinerary.filter(item => item.itineraryId !== id);
    setItinerary(updated);
    saveItinerary(updated);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const updated = [...itinerary];
    if (direction === 'up' && index > 0) {
      [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    } else if (direction === 'down' && index < updated.length - 1) {
      [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]];
    }
    setItinerary(updated);
    saveItinerary(updated);
  };

  return (
    <Row gutter={24}>
      <Col xs={24} md={12}>
        <Title level={3}>Danh sách điểm đến</Title>
        <List
          grid={{ gutter: 16, column: 2 }}
          dataSource={destinations}
          renderItem={item => (
            <List.Item>
              <DestinationCard
                destination={item}
                extra={<Button type="primary" onClick={() => handleAdd(item)}>Thêm</Button>}
              />
            </List.Item>
          )}
        />
      </Col>
      <Col xs={24} md={12}>
        <Title level={3}>Lịch trình của bạn</Title>
        <DatePicker
          value={selectedDate ? moment(selectedDate, 'YYYY-MM-DD') : null}
          onChange={(date) => setSelectedDate(date ? date.format('YYYY-MM-DD') : '')}
          style={{ marginBottom: 16 }}
        />
        <List
          itemLayout="horizontal"
          dataSource={itinerary}
          renderItem={(item, index) => (
            <List.Item
              actions={[
                <Button onClick={() => moveItem(index, 'up')} disabled={index === 0}>Lên</Button>,
                <Button onClick={() => moveItem(index, 'down')} disabled={index === itinerary.length - 1}>Xuống</Button>,
                <Button danger onClick={() => handleRemove(item.itineraryId)}>Xóa</Button>
              ]}
            >
              <List.Item.Meta
                title={`${item.name} (${item.date})`}
                description={`Thời gian tham quan: ${item.visitDuration} phút`}
              />
            </List.Item>
          )}
        />
      </Col>
    </Row>
  );
};

export default Itinerary;