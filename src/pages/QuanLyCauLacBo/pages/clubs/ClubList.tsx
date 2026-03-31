import React, { useState, useEffect } from 'react';
import {
  Table, Button, Space, Tag, Input, Popconfirm,
  Avatar, Tooltip, Modal, message
} from 'antd';
import {
  PlusOutlined, EditOutlined, DeleteOutlined,
  TeamOutlined, SearchOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { Club } from '../../types';
import { clubService } from '../../services/clubService';
import ClubForm from './ClubForm';
import ClubMembers from './ClubMembers';
import dayjs from 'dayjs';

const ClubList: React.FC = () => {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [search, setSearch] = useState('');
  const [formVisible, setFormVisible] = useState(false);
  const [membersVisible, setMembersVisible] = useState(false);
  const [editingClub, setEditingClub] = useState<Club | null>(null);
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);

  const loadClubs = () => setClubs(clubService.getAll());

  useEffect(() => { loadClubs(); }, []);

  const filtered = clubs.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.president.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    clubService.delete(id);
    message.success('Xóa CLB thành công');
    loadClubs();
  };

  const columns: ColumnsType<Club> = [
    {
      title: 'Ảnh', dataIndex: 'avatar', width: 60,
      render: (url, record) => (
        <Avatar src={url} size={40}>{record.name[0]}</Avatar>
      ),
    },
    {
      title: 'Tên CLB', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Ngày thành lập', dataIndex: 'foundedDate',
      sorter: (a, b) => a.foundedDate.localeCompare(b.foundedDate),
      render: (val) => dayjs(val).format('DD/MM/YYYY'),
    },
    {
      title: 'Chủ nhiệm', dataIndex: 'president',
      sorter: (a, b) => a.president.localeCompare(b.president),
    },
    {
      title: 'Mô tả', dataIndex: 'description',
      render: (html) => (
        <Tooltip title={<div dangerouslySetInnerHTML={{ __html: html }} />}>
          <div
            style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </Tooltip>
      ),
    },
    {
      title: 'Hoạt động', dataIndex: 'isActive',
      filters: [{ text: 'Có', value: true }, { text: 'Không', value: false }],
      onFilter: (value, record) => record.isActive === value,
      render: (val) => <Tag color={val ? 'green' : 'red'}>{val ? 'Có' : 'Không'}</Tag>,
    },
    {
      title: 'Thao tác', width: 150,
      render: (_, record) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button icon={<EditOutlined />} size="small"
              onClick={() => { setEditingClub(record); setFormVisible(true); }} />
          </Tooltip>
          <Tooltip title="Xem thành viên">
            <Button icon={<TeamOutlined />} size="small"
              onClick={() => { setSelectedClub(record); setMembersVisible(true); }} />
          </Tooltip>
          <Popconfirm title="Xác nhận xóa CLB này?" onConfirm={() => handleDelete(record.id)}>
            <Tooltip title="Xóa">
              <Button icon={<DeleteOutlined />} size="small" danger />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16, justifyContent: 'space-between', width: '100%' }}>
        <Input.Search
          placeholder="Tìm tên CLB, chủ nhiệm..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: 300 }}
        />
        <Button type="primary" icon={<PlusOutlined />}
          onClick={() => { setEditingClub(null); setFormVisible(true); }}>
          Thêm CLB
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 10 }}
      />

      {/* Form thêm/sửa */}
      <ClubForm
        visible={formVisible}
        club={editingClub}
        onClose={() => setFormVisible(false)}
        onSuccess={() => { setFormVisible(false); loadClubs(); }}
      />

      {/* Modal xem thành viên */}
      {selectedClub && (
        <Modal
          title={`Thành viên CLB: ${selectedClub.name}`}
          visible={membersVisible}
          onCancel={() => setMembersVisible(false)}
          footer={null}
          width={800}
        >
          <ClubMembers clubId={selectedClub.id} />
        </Modal>
      )}
    </div>
  );
};

export default ClubList;