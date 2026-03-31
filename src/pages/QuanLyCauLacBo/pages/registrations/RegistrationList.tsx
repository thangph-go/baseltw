import React, { useState, useEffect } from 'react';
import {
  Table, Button, Space, Tag, Input, Select,
  Popconfirm, Modal, Form, message, Checkbox, Tooltip
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Registration, RegistrationStatus } from '../../types';
import { registrationService } from '../../services/registrationService';
import { clubService } from '../../services/clubService';
import { Club } from '../../types';
import RegistrationForm from './RegistrationForm';
import HistoryModal from './HistoryModal';

const statusColors: Record<RegistrationStatus, string> = {
  Pending: 'orange', Approved: 'green', Rejected: 'red',
};

const RegistrationList: React.FC = () => {
  const [regs, setRegs] = useState<Registration[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [clubFilter, setClubFilter] = useState<string>('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals
  const [formVisible, setFormVisible] = useState(false);
  const [editingReg, setEditingReg] = useState<Registration | null>(null);
  const [historyReg, setHistoryReg] = useState<Registration | null>(null);
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [rejectNote, setRejectNote] = useState('');
  const [rejectTargetIds, setRejectTargetIds] = useState<string[]>([]);

  const load = () => {
    setRegs(registrationService.getAll());
    setClubs(clubService.getAll());
  };
  useEffect(() => { load(); }, []);

  // Filter
  const filtered = regs.filter(r => {
    const matchSearch = r.fullName.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || r.status === statusFilter;
    const matchClub = !clubFilter || r.clubId === clubFilter;
    return matchSearch && matchStatus && matchClub;
  });

  // Duyệt nhiều
  const handleApproveSelected = () => {
    Modal.confirm({
      title: `Duyệt ${selectedIds.length} đơn đã chọn?`,
      onOk: () => {
        registrationService.changeStatus(selectedIds, 'Approved', 'Duyệt bởi Admin');
        message.success('Đã duyệt các đơn');
        setSelectedIds([]);
        load();
      }
    });
  };

  // Từ chối nhiều — mở modal nhập lý do
  const handleRejectSelected = (ids: string[]) => {
    setRejectTargetIds(ids);
    setRejectNote('');
    setRejectModalVisible(true);
  };

  const confirmReject = () => {
    if (!rejectNote.trim()) {
      message.error('Bắt buộc nhập lý do từ chối!');
      return;
    }
    registrationService.changeStatus(rejectTargetIds, 'Rejected', rejectNote);
    message.success('Đã từ chối các đơn');
    setRejectModalVisible(false);
    setSelectedIds([]);
    load();
  };

  const handleDelete = (id: string) => {
    registrationService.delete(id);
    message.success('Đã xóa đơn đăng ký');
    load();
  };

  const columns: ColumnsType<Registration> = [
    {
      title: '', width: 40,
      render: (_, record) => (
        <Checkbox
          checked={selectedIds.includes(record.id)}
          onChange={e => {
            setSelectedIds(prev =>
              e.target.checked ? [...prev, record.id] : prev.filter(id => id !== record.id)
            );
          }}
        />
      ),
    },
    { title: 'Họ tên', dataIndex: 'fullName', sorter: (a, b) => a.fullName.localeCompare(b.fullName) },
    { title: 'Email', dataIndex: 'email' },
    { title: 'SĐT', dataIndex: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender' },
    {
      title: 'CLB', dataIndex: 'clubId',
      render: (id) => clubs.find(c => c.id === id)?.name || id,
      sorter: (a, b) => {
        const na = clubs.find(c => c.id === a.clubId)?.name || '';
        const nb = clubs.find(c => c.id === b.clubId)?.name || '';
        return na.localeCompare(nb);
      },
    },
    {
      title: 'Trạng thái', dataIndex: 'status',
      render: (s: RegistrationStatus) => <Tag color={statusColors[s]}>{s}</Tag>,
      filters: ['Pending', 'Approved', 'Rejected'].map(s => ({ text: s, value: s })),
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Thao tác', width: 200,
      render: (_, record) => (
        <Space size={4}>
          <Button size="small" onClick={() => { setEditingReg(record); setFormVisible(true); }}>
            Sửa
          </Button>
          <Button size="small" type="link"
            onClick={() => setHistoryReg(record)}>Lịch sử</Button>
          {record.status === 'Pending' && (
            <>
              <Button size="small" type="primary"
                onClick={() => {
                  Modal.confirm({
                    title: 'Duyệt đơn này?',
                    onOk: () => {
                      registrationService.changeStatus([record.id], 'Approved', '');
                      load();
                    }
                  });
                }}>Duyệt</Button>
              <Button size="small" danger
                onClick={() => handleRejectSelected([record.id])}>
                Từ chối
              </Button>
            </>
          )}
          <Popconfirm title="Xóa đơn này?" onConfirm={() => handleDelete(record.id)}>
            <Button size="small" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      {/* Bulk actions */}
      {selectedIds.length > 0 && (
        <Space style={{ marginBottom: 12, padding: '8px 12px', background: '#e6f7ff', borderRadius: 6 }}>
          <span>Đã chọn <b>{selectedIds.length}</b> đơn</span>
          <Button type="primary" onClick={handleApproveSelected}>
            Duyệt {selectedIds.length} đơn đã chọn
          </Button>
          <Button danger onClick={() => handleRejectSelected(selectedIds)}>
            Từ chối {selectedIds.length} đơn đã chọn
          </Button>
          <Button onClick={() => setSelectedIds([])}>Bỏ chọn</Button>
        </Space>
      )}

      {/* Filters */}
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="Tìm tên, email..."
          value={search} onChange={e => setSearch(e.target.value)} style={{ width: 250 }} />
        <Select placeholder="Lọc trạng thái" allowClear style={{ width: 160 }}
          onChange={setStatusFilter}>
          <Select.Option value="Pending">Pending</Select.Option>
          <Select.Option value="Approved">Approved</Select.Option>
          <Select.Option value="Rejected">Rejected</Select.Option>
        </Select>
        <Select placeholder="Lọc CLB" allowClear style={{ width: 200 }}
          onChange={setClubFilter}>
          {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
        <Button type="primary" onClick={() => { setEditingReg(null); setFormVisible(true); }}>
          + Thêm đơn
        </Button>
      </Space>

      <Table rowKey="id" columns={columns} dataSource={filtered} pagination={{ pageSize: 10 }} />

      {/* Form thêm/sửa */}
      <RegistrationForm
        visible={formVisible}
        registration={editingReg}
        clubs={clubs}
        onClose={() => setFormVisible(false)}
        onSuccess={() => { setFormVisible(false); load(); }}
      />

      {/* Modal từ chối — bắt buộc nhập lý do */}
      <Modal
        title="Lý do từ chối"
        visible={rejectModalVisible}
        onOk={confirmReject}
        onCancel={() => setRejectModalVisible(false)}
        okText="Xác nhận từ chối"
        okButtonProps={{ danger: true }}
      >
        <Form.Item
          label="Lý do từ chối"
          required
          help={!rejectNote.trim() ? 'Bắt buộc nhập lý do' : ''}
        >
          <Input.TextArea
            rows={4}
            value={rejectNote}
            onChange={e => setRejectNote(e.target.value)}
            placeholder="Nhập lý do từ chối..."
          />
        </Form.Item>
      </Modal>

      {/* Modal lịch sử */}
      {historyReg && (
        <HistoryModal
          registration={historyReg}
          onClose={() => setHistoryReg(null)}
        />
      )}
    </div>
  );
};

export default RegistrationList;