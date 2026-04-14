import React, { useState, useMemo } from 'react';
import {
  Table, Button, Input, Select, Space, Tag, Modal, Form, InputNumber, Popconfirm, message
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

enum TrangThaiKhoaHoc {
    OPEN = 'Đang mở',
    CLOSED = 'Đã kết thúc',
    PAUSED = 'Đã tạm dừng'
}

interface KhoaHoc {
    id: string;
    tenKhoaHoc: string;
    giangVien: string;
    soLuongHocVien: number;
    trangThai: TrangThaiKhoaHoc;
    moTa: string;
}

const GiangVien = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D', 'Hoàng Minh E', 'Vũ Trọng F'];

const duLieuKhoiTao: KhoaHoc[] = [
    { 
        id: '1', 
        tenKhoaHoc: 'ReactJS Cơ bản', 
        giangVien: 'Nguyễn Văn A', 
        soLuongHocVien: 50, 
        trangThai: TrangThaiKhoaHoc.OPEN, 
        moTa: '<p>Khóa học React cơ bản</p>' },
    { 
        id: '2', 
        tenKhoaHoc: 'TypeScript Nâng cao', 
        giangVien: 'Trần Thị B', 
        soLuongHocVien: 0, 
        trangThai: TrangThaiKhoaHoc.PAUSED, 
        moTa: '<p>TypeScript cho người đi làm</p>' },
    { 
        id: '3', 
        tenKhoaHoc: 'Node.js & Express.js Thực chiến', 
        giangVien: 'Lê Văn C', 
        soLuongHocVien: 120, 
        trangThai: TrangThaiKhoaHoc.OPEN, 
        moTa: '<p>Xây dựng RESTful API mạnh mẽ với Node.js và cơ sở dữ liệu MongoDB.</p>' 
    },
    { 
        id: '4', 
        tenKhoaHoc: 'Thiết kế UX/UI với Figma', 
        giangVien: 'Phạm Thị D', 
        soLuongHocVien: 35, 
        trangThai: TrangThaiKhoaHoc.CLOSED, 
        moTa: '<p>Làm chủ công cụ Figma từ con số 0 đến chuyên nghiệp dành cho Designer.</p>' 
    },
    { 
        id: '5', 
        tenKhoaHoc: 'Python & Phân tích dữ liệu', 
        giangVien: 'Hoàng Minh E', 
        soLuongHocVien: 200, 
        trangThai: TrangThaiKhoaHoc.OPEN, 
        moTa: '<p>Bước đầu làm quen với Data Science và Machine Learning bằng Python.</p>' 
    },
    { 
        id: '6', 
        tenKhoaHoc: 'DevOps cơ bản: Docker & CI/CD', 
        giangVien: 'Vũ Trọng F', 
        soLuongHocVien: 85, 
        trangThai: TrangThaiKhoaHoc.PAUSED, 
        moTa: '<p>Hướng dẫn đóng gói và tự động hóa triển khai ứng dụng web.</p>' 
    }
];

const QuanLyKhoaHocOnline: React.FC = () => {
    const [khoaHoc, setKhoaHoc] = useState<KhoaHoc[]>(duLieuKhoiTao);
    const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState('');

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingCourse, setEditingCourse] = useState<KhoaHoc | null>(null);

    const [form] = Form.useForm();

    const locKhoaHoc = useMemo(() => {
        return khoaHoc.filter(
        kh => kh.tenKhoaHoc.toLowerCase().includes(tuKhoaTimKiem.toLowerCase())
        );
    }, [khoaHoc, tuKhoaTimKiem]);

    const xuLyXoa = (id: string) => {
        setKhoaHoc(prev => prev.filter(c => c.id !== id));
        message.success('Xoá khoá học thành công');
    };

    const xuLySua = (record: KhoaHoc) => {
        setEditingCourse(record);
        form.setFieldsValue(record);
        setIsModalVisible(true);
    };

    const xuLyThem = () => {
        setEditingCourse(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const xuLyModal = () => {
        form.validateFields().then((values) => {
        if (editingCourse) {
            setKhoaHoc(prev => prev.map(c => c.id === editingCourse.id ? { ...c, ...values } : c));
            message.success('Cập nhật thành công!');
        } else {
            const khoaHocMoi: KhoaHoc = {
                ...values,
                id: Date.now().toString(),
            };
            setKhoaHoc([...khoaHoc, khoaHocMoi]);
            message.success('Thêm mới thành công');
        }
        setIsModalVisible(false);
        }).catch(info => {
            console.log('Validate Failed:', info);
        });
    };

    const kiemTraKhongTrungLap = (_: any, value: string) => {
        if (!value) return Promise.resolve();
            const isDuplicate = khoaHoc.some(
            c => c.tenKhoaHoc.toLowerCase() === value.toLowerCase() && c.id !== editingCourse?.id
        );

        if (isDuplicate) {
            return Promise.reject(new Error('Tên khóa học đã tồn tại'));
        }
        return Promise.resolve();
    };

    const columns: ColumnsType<KhoaHoc> = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Tên khóa học',
            dataIndex: 'tenKhoaHoc',
            key: 'tenKhoaHoc',
        },
        {
            title: 'Giảng viên',
            dataIndex: 'giangVien',
            key: 'giangVien',
            filters: GiangVien.map(inst => ({ text: inst, value: inst })),
            onFilter: (value, record) => record.giangVien === value,
        },
        {
            title: 'Số lượng HV',
            dataIndex: 'soLuongHocVien',
            key: 'soLuongHocVien',
            sorter: (a, b) => a.soLuongHocVien - b.soLuongHocVien,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'trangThai',
            key: 'trangThai',
            filters: Object.values(TrangThaiKhoaHoc).map(status => ({ text: status, value: status })),
            onFilter: (value, record) => record.trangThai === value,
            render: (trangThai: TrangThaiKhoaHoc) => {
                let color;
                if (trangThai === TrangThaiKhoaHoc.OPEN) {
                    color = 'green';
                } else if (trangThai === TrangThaiKhoaHoc.CLOSED) {
                    color = 'red';
                } else {
                    color = 'orange';
                }
                return <Tag color={color}>{trangThai}</Tag>;
            },
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => {
                const canDelete = record.soLuongHocVien === 0;
                return (
                    <Space size="middle">
                        <Button 
                            type="text" 
                            icon={<EditOutlined />} 
                            onClick={() => xuLySua(record)} 
                        />
                        {canDelete ? (
                            <Popconfirm
                                title="Bạn có chắc chắn muốn xóa khóa học này không?"
                                onConfirm={() => xuLyXoa(record.id)}
                                okText="Đồng ý"
                                cancelText="Hủy"
                            >
                                <Button type="text" danger icon={<DeleteOutlined />} />
                            </Popconfirm>
                        ) : (
                            <Button type="text" danger disabled icon={<DeleteOutlined />} title="Không thể xóa khóa học đang có học viên" />
                        )}
                    </Space>
                );
            },
        },
    ];

    return (
        <div style={{ padding: '24px' }}>
        <h2>Quản lý khóa học trực tuyến</h2>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <Input
            placeholder="Tìm kiếm theo tên khóa học..."
            prefix={<SearchOutlined />}
            value={tuKhoaTimKiem}
            onChange={e => setTuKhoaTimKiem(e.target.value)}
            style={{ width: 300 }}
            />
            <Button type="primary" icon={<PlusOutlined />} onClick={xuLyThem}>
                Thêm khóa học
            </Button>
        </div>

        <Table
            columns={columns}
            dataSource={locKhoaHoc}
            rowKey="id"
            pagination={{ pageSize: 5 }}
        />

            <Modal
                title={editingCourse ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
                visible={isModalVisible}
                onOk={xuLyModal}
                onCancel={() => setIsModalVisible(false)}
                okText="Lưu"
                cancelText="Hủy"
                destroyOnClose
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="tenKhoaHoc"
                        label="Tên khóa học"
                        rules={[
                            { required: true, message: 'Vui lòng nhập tên khóa học!' },
                            { max: 100, message: 'Tên khóa học không vượt quá 100 ký tự!' },
                            { validator: kiemTraKhongTrungLap }
                        ]}
                    >
                        <Input placeholder="Nhập tên khóa học" />
                    </Form.Item>

                    <Form.Item
                        name="giangVien"
                        label="Giảng viên"
                        rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
                    >
                        <Select placeholder="Chọn giảng viên">
                            {GiangVien.map(inst => (
                                <Select.Option key={inst} value={inst}>{inst}</Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="soLuongHocVien"
                        label="Số lượng học viên"
                        rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}
                        initialValue={0}
                    >
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        name="trangThai"
                        label="Trạng thái"
                        rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
                    >
                        <Select placeholder="Chọn trạng thái">
                            {Object.entries(TrangThaiKhoaHoc).map(([key, value]) => (
                                <Select.Option key={key} value={value}>{value}</Select.Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="moTa"
                        label="Mô tả khóa học (HTML)"
                    >
                        <Input.TextArea rows={4} placeholder="<p>Nhập mô tả dạng HTML vào đây...</p>" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default QuanLyKhoaHocOnline;