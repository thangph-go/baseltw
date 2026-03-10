import { Table, Button, message, Card, Statistic, Row, Col, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';

interface TranDau {
    id: number;
    nguoiChoi: string;
    may: string;
    ketQua: string;
}

const luaChon = ["Kéo", "Búa", "Bao"];

const KeoBuaBao = () => {
    const [danhSachTran, themDanhSachTran] = useState<TranDau[]>([]);
    const [tranDauHienTai, themTranDauHienTai] = useState<TranDau | null>(null);

    const randomComputer = () => {
        const index = Math.floor(Math.random() * 3);
        return luaChon[index];
    };

    const soSanhKetQua = (nguoiChoi: string, may: string) => {
        if (nguoiChoi === may) return "HOÀ";

        if (nguoiChoi === "Kéo" && may === "Bao") return "THẮNG";
        if (nguoiChoi === "Búa" && may=== "Kéo") return "THẮNG";
        if (nguoiChoi === "Bao" && may === "Búa") return "THẮNG";

        return "THUA";
    };

    const choiGame = (nguoiChoiChon: string) => {
        const mayChon = randomComputer();
        const ketQua = soSanhKetQua(nguoiChoiChon, mayChon);

        const tranDauMoi: TranDau = {
            id: danhSachTran.length + 1,
            nguoiChoi: nguoiChoiChon,
            may: mayChon,
            ketQua: ketQua,
        }

        themDanhSachTran([tranDauMoi, ...danhSachTran]);

        themTranDauHienTai(tranDauMoi);
    };

    const thang = danhSachTran.filter(i => i.ketQua === "THẮNG").length;
    const thua = danhSachTran.filter(i => i.ketQua === "THUA").length;
    const hoa = danhSachTran.filter(i => i.ketQua === "HOÀ").length;

    const cot: ColumnsType<TranDau> = [
        {
            title: 'STT',
            key: 'id',
            width: 70,
            align: 'center',
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Người chơi',
            dataIndex: 'nguoiChoi',
            key: 'nguoiChoi',
            align: 'center',
        },
        {
            title: 'Máy',
            dataIndex: 'may',
            key: 'may',
            align: 'center',
        },
        {
            title: 'Kết Quả',
            dataIndex: 'ketQua',
            key: 'ketQua',
            align: 'center',
            render: (text, string) => {
                if(text === "THẮNG") return <Tag color='green'>THẮNG</Tag>
                if (text === 'THUA') return <Tag color="red">THUA</Tag>;
                return <Tag color="gold">HOÀ</Tag>;
            }
        }
    ];

    return (
        <div style={{ padding: 20 }}>

            <h1>Game Kéo - Búa - Bao</h1>

            <Row gutter={16} style={{ marginBottom: 20 }}>
                <Col span={8}>
                    <Card>
                        <Statistic title="Thắng" value={thang} valueStyle={{ color: "green" }} />
                    </Card>
                </Col>

                <Col span={8}>
                    <Card>
                        <Statistic title="Thua" value={thua} valueStyle={{ color: "red" }} />
                    </Card>
                </Col>

                <Col span={8}>
                    <Card>
                        <Statistic title="Hòa" value={hoa} valueStyle={{ color: "orange" }} />
                    </Card>
                </Col>
            </Row>

            <Card style={{ marginBottom: 20 }}>
                <Button
                    type='primary'
                    onClick={() => choiGame('Kéo')}
                    style={{ marginRight: 10 }}
                >
                    Kéo
                </Button>

                <Button
                    type='primary'
                    onClick={() => choiGame('Búa')}
                    style={{ marginRight: 10 }}
                >
                    Búa
                </Button>

                <Button
                    type='primary'
                    onClick={() => choiGame('Bao')}
                >
                    Bao
                </Button>
            </Card>

            {tranDauHienTai && (
                <Card title="Kết quả ván vừa chơi" style={{ marginBottom: 20 }}>

                    <p><b>Bạn chọn:</b> {tranDauHienTai.nguoiChoi}</p>

                    <p><b>Máy chọn:</b> {tranDauHienTai.may}</p>

                    <p>
                        <b>Kết quả:</b>
                        {tranDauHienTai.ketQua === 'THẮNG' && <Tag color="green">Thắng</Tag>}
                        {tranDauHienTai.ketQua === 'THUA' && <Tag color="red">Thua</Tag>}
                        {tranDauHienTai.ketQua === 'HOÀ' && <Tag color="gold">Hòa</Tag>}
                    </p>

                </Card>
            )}

            <Card title="Lịch sử ván đấu">
                <Table
                    rowKey="id"
                    columns={cot}
                    dataSource={danhSachTran}
                />
            </Card>

        </div>
    );

};

export default KeoBuaBao;