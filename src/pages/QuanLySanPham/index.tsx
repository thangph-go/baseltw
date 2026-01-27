import { Table, Button, Modal, Popconfirm, Form, Input, InputNumber, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';

interface SanPham {
    id: number;
    name: string;
    price: number;
    quantity: number;
}


const danhSachSanPham = [
    { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
    { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
    { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
    { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
    { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

const QuanLySanPham = () => {
    const [data, setData] = useState<SanPham[]>(danhSachSanPham);

    const [isModalOpen, setModalOpen] = useState(false);
    const [form] = Form.useForm();

    const deleteSanPham = (id: number) => {
        setData(data.filter(item => item.id !== id));
        message.success('Xoá sản phẩm thành công');
    };

    const [searchText, setSearchText] = useState<string>('');

    const filteredData = data.filter(item =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
    );

    
    const columns: ColumnsType<SanPham> = [
        {
            title: 'STT',
            key: 'id',
            width: 60,
            align: 'center',
            render: (text: any, record: any, index: number) => index + 1,
        },
        {
            title: 'Tên',
            dataIndex: 'name',
            key: 'name',
            width: 300,
            align: 'center',
        },
        {
            title: 'Giá',
            dataIndex: 'price',
            key: 'price',
            width: 100,
            align: 'center'
            
        },
        {
            title: 'Số lượng',
            dataIndex: 'quantity',
            key: 'quantity',
            width: 100,
            align: 'center'
            
        },
        {
            title: 'Thao tác',
            width: 200,
            align: 'center',
            render: (_: any, record: SanPham) => (
                <div>
                    
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xoá sản phẩm này không?"
                        onConfirm={ () => deleteSanPham(record.id)}
                    >
                        <Button>Xoá</Button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    return (
        <div>
            <h1>Quản lý sản phẩm</h1>

            <Modal
                title="Thêm sản phẩm"
                visible={isModalOpen}
                onCancel={ () => setModalOpen(false)}
                onOk={ () => {
                    form.validateFields().then(values => {
                        const newProduct = {
                            id: data.length + 1,
                            ...values,
                        };

                        setData([...data, newProduct]);
                        message.success('Thêm sản phẩm thành công');
                        form.resetFields();
                        setModalOpen(false);
                    });
                }}
            >
                <Form form={form} layout='vertical'>
                    <Form.Item
                        label="Tên sản phẩm"
                        name="name"
                        rules={[{required: true}]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item 
                        label="Giá"
                        name="price"
                        rules={[{required: true, type: 'number', min: 1}]}
                    >
                        <InputNumber/>
                    </Form.Item>

                    <Form.Item
                        label="Số lượng"
                        name="quantity"
                        rules={[{ required: true, type: 'number', min: 1 }]}
                    >
                        <InputNumber/>
                    </Form.Item>
                </Form>

            </Modal>

            <Input.Search
                placeholder="Tìm kiếm theo tên sản phẩm"
                allowClear
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 300, marginBottom: 16, marginRight: 10}}
            />

            <Button 
                type='primary'
                icon={<PlusOutlined />}
                onClick={ () => setModalOpen(true)}
                style={{ marginBottom: 16}}
            >Thêm sản phẩm</Button>

            <Table
                rowKey="id"
                columns={columns}
                dataSource={filteredData}
            />

        </div>
        
    );
};

export default QuanLySanPham;