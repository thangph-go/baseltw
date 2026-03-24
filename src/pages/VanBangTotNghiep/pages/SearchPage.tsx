import React, { useState } from 'react';
import { Form, Input, Button, Table, message, Card } from 'antd';
import { Diploma, Decision } from '../types';

interface Props {
  diplomas: Diploma[];
  decisions: Decision[];
  setDecisions: React.Dispatch<React.SetStateAction<Decision[]>>;
}

const SearchPage: React.FC<Props> = ({ diplomas, decisions, setDecisions }) => {
  const [form] = Form.useForm();
  const [results, setResults] = useState<Diploma[]>([]);

  const onFinish = (values: any) => {
    const activeParams = Object.keys(values).filter(key => values[key] !== undefined && values[key] !== '');

    if (activeParams.length < 2) {
      message.error('Yêu cầu nhập ít nhất 2 tham số để tra cứu!');
      return;
    }

    const filtered = diplomas.filter(dip => {
      let isMatch = true;
      if (values.soHieu && dip.soHieu !== values.soHieu) isMatch = false;
      if (values.soVaoSo && dip.soVaoSo.toString() !== values.soVaoSo) isMatch = false;
      if (values.studentId && dip.studentId !== values.studentId) isMatch = false;
      if (values.fullName && dip.fullName.toLowerCase() !== values.fullName.toLowerCase()) isMatch = false;
      if (values.dob && dip.dob !== values.dob) isMatch = false;
      return isMatch;
    });

    setResults(filtered);

    if (filtered.length > 0) {
      const viewedDecisions = new Set(filtered.map(d => d.decisionId));
      setDecisions(prev => prev.map(d => 
        viewedDecisions.has(d.id) ? { ...d, viewCount: d.viewCount + 1 } : d
      ));
      message.success('Tra cứu thành công!');
    } else {
      message.info('Không tìm thấy văn bằng nào khớp với thông tin.');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <Card title="Tra cứu văn bằng">
        <Form form={form} layout="inline" onFinish={onFinish}>
          <Form.Item name="soHieu" label="Số hiệu"><Input /></Form.Item>
          <Form.Item name="soVaoSo" label="Số vào sổ"><Input /></Form.Item>
          <Form.Item name="studentId" label="MSV"><Input /></Form.Item>
          <Form.Item name="fullName" label="Họ tên"><Input /></Form.Item>
          <Form.Item name="dob" label="Ngày sinh"><Input placeholder="DD/MM/YYYY" /></Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">Tra cứu</Button>
          </Form.Item>
        </Form>
      </Card>

      {results.length > 0 && (
        <Table
          style={{ marginTop: 20 }}
          dataSource={results}
          rowKey="id"
          columns={[
            { title: 'Số vào sổ', dataIndex: 'soVaoSo' },
            { title: 'Số hiệu', dataIndex: 'soHieu' },
            { title: 'Họ tên', dataIndex: 'fullName' },
            { title: 'MSV', dataIndex: 'studentId' },
            { title: 'Ngày sinh', dataIndex: 'dob' },
            {
              title: 'Quyết định',
              key: 'decision',
              render: (_, record) => {
                const dec = decisions.find(d => d.id === record.decisionId);
                return dec ? dec.decisionNumber : '';
              },
            },
          ]}
        />
      )}
    </div>
  );
};

export default SearchPage;