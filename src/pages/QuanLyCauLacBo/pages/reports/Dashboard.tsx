import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic } from 'antd';
import { Column } from '@ant-design/charts';
import { clubService } from '../../services/clubService';
import { registrationService } from '../../services/registrationService';
import { Club, Registration } from '../../types';

const Dashboard: React.FC = () => {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [regs, setRegs] = useState<Registration[]>([]);

  useEffect(() => {
    setClubs(clubService.getAll());
    setRegs(registrationService.getAll());
  }, []);

  const pending  = regs.filter(r => r.status === 'Pending').length;
  const approved = regs.filter(r => r.status === 'Approved').length;
  const rejected = regs.filter(r => r.status === 'Rejected').length;

  // Dữ liệu cho Column chart — mỗi CLB có 3 dòng (Pending/Approved/Rejected)
  const chartData = clubs.flatMap(club => {
    const clubRegs = regs.filter(r => r.clubId === club.id);
    return [
      { club: club.name, status: 'Pending',  value: clubRegs.filter(r => r.status === 'Pending').length },
      { club: club.name, status: 'Approved', value: clubRegs.filter(r => r.status === 'Approved').length },
      { club: club.name, status: 'Rejected', value: clubRegs.filter(r => r.status === 'Rejected').length },
    ];
  });

  const chartConfig = {
    data: chartData,
    xField: 'club',
    yField: 'value',
    seriesField: 'status',   // Group theo trạng thái
    isGroup: true,           // Grouped column chart
    columnStyle: { radius: [4, 4, 0, 0] },
    color: ['#faad14', '#52c41a', '#ff4d4f'], // Pending, Approved, Rejected
    label: {
      position: 'top' as const,
      style: { fontSize: 11 },
    },
    legend: { position: 'top' as const },
    xAxis: { label: { autoRotate: true } },
    yAxis: { minLimit: 0, tickInterval: 1 },
  };

  return (
    <div>
      {/* Thống kê tổng quan */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng số CLB" value={clubs.length} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Đơn Pending"
              value={pending}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Đơn Approved"
              value={approved}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Đơn Rejected"
              value={rejected}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Column Chart */}
      <Card title="Số đơn đăng ký theo từng CLB">
        {clubs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>
            Chưa có dữ liệu
          </div>
        ) : (
          <Column {...chartConfig} />
        )}
      </Card>
    </div>
  );
};

export default Dashboard;