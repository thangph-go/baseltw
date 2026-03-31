import React, { useEffect, useState } from 'react';
import { Table, Tag, Empty } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Registration } from '../../types';
import { registrationService } from '../../services/registrationService';

interface Props {
  clubId: string;
}

const ClubMembers: React.FC<Props> = ({ clubId }) => {
  const [members, setMembers] = useState<Registration[]>([]);

  useEffect(() => {
    setMembers(registrationService.getApprovedByClub(clubId));
  }, [clubId]);

  const columns: ColumnsType<Registration> = [
    {
      title: 'Họ tên',
      dataIndex: 'fullName',
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'SĐT',
      dataIndex: 'phone',
    },
    {
      title: 'Giới tính',
      dataIndex: 'gender',
      render: (val: string) => {
        const map: Record<string, string> = {
          Male: 'Nam',
          Female: 'Nữ',
          Other: 'Khác',
        };
        return map[val] || val;
      },
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
    },
    {
      title: 'Sở trường',
      dataIndex: 'skills',
    },
    {
      title: 'Trạng thái',
      render: () => <Tag color="green">Approved</Tag>,
    },
  ];

  if (members.length === 0) {
    return <Empty description="CLB chưa có thành viên nào được duyệt" />;
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={members}
      pagination={{ pageSize: 5 }}
      size="small"
    />
  );
};

export default ClubMembers;