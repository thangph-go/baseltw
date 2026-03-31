import React, { useState, useEffect } from 'react';
import { Table, Select, Button, Modal, Space, message, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Registration } from '../../types';
import { registrationService } from '../../services/registrationService';
import { clubService } from '../../services/clubService';
import { Club } from '../../types';

const MemberList: React.FC = () => {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [selectedClubId, setSelectedClubId] = useState<string>('');
  const [members, setMembers] = useState<Registration[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [transferVisible, setTransferVisible] = useState(false);
  const [targetClubId, setTargetClubId] = useState<string>('');

  useEffect(() => {
    const c = clubService.getAll();
    setClubs(c);
    if (c.length > 0) setSelectedClubId(c[0].id);
  }, []);

  useEffect(() => {
    if (selectedClubId) {
      setMembers(registrationService.getApprovedByClub(selectedClubId));
      setSelectedIds([]);
    }
  }, [selectedClubId]);

  const handleTransfer = () => {
    if (!targetClubId) { message.error('Chọn CLB muốn chuyển đến'); return; }
    registrationService.transferClub(selectedIds, targetClubId);
    message.success(`Đã chuyển ${selectedIds.length} thành viên sang CLB mới`);
    setTransferVisible(false);
    setSelectedIds([]);
    setMembers(registrationService.getApprovedByClub(selectedClubId));
  };

  const rowSelection = {
    selectedRowKeys: selectedIds,
    onChange: (keys: React.Key[]) => setSelectedIds(keys as string[]),
  };

  const columns: ColumnsType<Registration> = [
    { title: 'Họ tên', dataIndex: 'fullName', sorter: (a, b) => a.fullName.localeCompare(b.fullName) },
    { title: 'Email', dataIndex: 'email' },
    { title: 'SĐT', dataIndex: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender' },
    { title: 'Địa chỉ', dataIndex: 'address' },
    { title: 'Sở trường', dataIndex: 'skills' },
    { title: 'Trạng thái', render: () => <Tag color="green">Approved</Tag> },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <span>Chọn CLB:</span>
        <Select value={selectedClubId} onChange={setSelectedClubId} style={{ width: 220 }}>
          {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
        {selectedIds.length > 0 && (
          <Button type="primary" onClick={() => setTransferVisible(true)}>
            Chuyển CLB cho {selectedIds.length} thành viên
          </Button>
        )}
      </Space>

      <Table
        rowKey="id"
        rowSelection={rowSelection}
        columns={columns}
        dataSource={members}
        pagination={{ pageSize: 10 }}
      />

      {/* Modal chuyển CLB */}
      <Modal
        title={`Chuyển CLB cho ${selectedIds.length} thành viên`}
        visible={transferVisible}
        onOk={handleTransfer}
        onCancel={() => setTransferVisible(false)}
        okText="Xác nhận chuyển"
      >
        <p>Bạn đang chuyển <b>{selectedIds.length}</b> thành viên sang CLB mới:</p>
        <Select
          placeholder="Chọn CLB đích"
          style={{ width: '100%' }}
          onChange={setTargetClubId}
        >
          {clubs
            .filter(c => c.id !== selectedClubId)
            .map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
      </Modal>
    </div>
  );
};

export default MemberList;