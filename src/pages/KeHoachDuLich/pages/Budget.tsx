import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Alert, InputNumber, Button, Typography } from 'antd';
import { Pie } from '@ant-design/charts';
import { getItinerary, getMaxBudget, saveMaxBudget } from '../utils/localStorage';
import type { ItineraryItem } from '../types';
import { formatVND } from '../utils/formatters';

const { Title } = Typography;

const Budget: React.FC = () => {
  const [budget, setBudget] = useState<number>(0);
  const [inputBudget, setInputBudget] = useState<number>(0);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);

  useEffect(() => {
    setBudget(getMaxBudget());
    setInputBudget(getMaxBudget());
    setItinerary(getItinerary());
  }, []);

  const handleUpdateBudget = () => {
    setBudget(inputBudget);
    saveMaxBudget(inputBudget);
  };

  const totalFood = itinerary.reduce((sum, item) => sum + item.costs.food, 0);
  const totalAcc = itinerary.reduce((sum, item) => sum + item.costs.accommodation, 0);
  const totalTrans = itinerary.reduce((sum, item) => sum + item.costs.transport, 0);
  const totalSpent = totalFood + totalAcc + totalTrans;

  const data = [
    { type: 'Ăn uống', value: totalFood },
    { type: 'Lưu trú', value: totalAcc },
    { type: 'Di chuyển', value: totalTrans },
  ];

  const config = {
    appendPadding: 10,
    data,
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
    <div>
      <Title level={2}>Quản lý ngân sách</Title>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card>
            <Statistic title="Ngân sách tối đa" value={budget} formatter={(val) => formatVND(Number(val))} />
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <InputNumber style={{ width: '100%' }} value={inputBudget} onChange={(v) => setInputBudget(v || 0)} />
              <Button type="primary" onClick={handleUpdateBudget}>Cập nhật</Button>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card>
            <Statistic
              title="Tổng chi phí dự kiến"
              value={totalSpent}
              formatter={(val) => formatVND(Number(val))}
              valueStyle={{ color: totalSpent > budget ? '#cf1322' : '#3f8600' }}
            />
          </Card>
        </Col>
      </Row>

      {totalSpent > budget && (
        <Alert message="Cảnh báo: Bạn đã vượt quá ngân sách dự kiến!" type="error" showIcon style={{ marginBottom: 24 }} />
      )}

      <Card title="Phân bổ ngân sách">
        <div style={{ width: '100%', height: 400 }}>
          <Pie {...config} />
        </div>
      </Card>
    </div>
  );
};

export default Budget;