import React from 'react';
import { Modal, Timeline, Tag, Typography } from 'antd';
import { Registration } from '../../types';
import dayjs from 'dayjs';

const actionColors: Record<string, string> = {
  Approved: 'green', Rejected: 'red', Pending: 'orange',
  Updated: 'blue', Created: 'gray',
};

interface Props {
  registration: Registration;
  onClose: () => void;
}

const HistoryModal: React.FC<Props> = ({ registration, onClose }) => (
  <Modal
    title={`Lịch sử thao tác: ${registration.fullName}`}
    visible
    onCancel={onClose}
    footer={null}
  >
    <Timeline mode="left">
      {[...registration.history].reverse().map(h => (
        <Timeline.Item key={h.id} color={actionColors[h.action] || 'blue'}>
          <Tag color={actionColors[h.action]}>{h.action}</Tag>
          <Typography.Text strong> {h.performedBy}</Typography.Text>
          <br />
          <Typography.Text type="secondary">
            {dayjs(h.performedAt).format('HH:mm DD/MM/YYYY')}
          </Typography.Text>
          {h.note && (
            <div style={{ marginTop: 4, color: '#666' }}>
              Ghi chú: {h.note}
            </div>
          )}
        </Timeline.Item>
      ))}
    </Timeline>
  </Modal>
);

export default HistoryModal;