import { Card, InputNumber, Button, Typography, Space, message } from 'antd';
import { useState } from 'react';

const { Title, Text } = Typography;

const DoanSoNgauNhien = () => {
    const[soNgauNhien, setSoNgauNhien] = useState<number>(
        Math.floor(Math.random() * 100) + 1
    );

    const[soDoan, setSoDoan] = useState<number | null>(null);
    const[luotDoan, setLuotDoan] = useState<number>(10);
    const[ketQua, setKetQua] = useState<string | null>(null);
    const[hetGame, setHetGame] = useState<boolean>(false);

    const xuLyDoan = () => {
        if(soDoan === null || soDoan < 1 || soDoan > 100) {
            message.warning("Vui lòng nhập số từ 1 đến 100");
            return;
        }

        if(hetGame) {
            return;
        }

        const luotDoanMoi = luotDoan - 1;
        setLuotDoan(luotDoanMoi);

        if(soDoan < soNgauNhien) {
            setKetQua('Bạn đoán quá thấp!');
        } else if(soDoan > soNgauNhien) {
            setKetQua('Bạn đoán quá cao!');
        } else {
            setKetQua('Chúc mừng! Bạn đã đoán đúng!');
            setHetGame(true);
            return;
        }

        if(luotDoan === 1) {
            setKetQua(`Bạn đã hết lượt! Số đúng là ${soNgauNhien}`);
            setHetGame(true);
        }
        setSoDoan(null);
    };

    const choiLai = () => {
        setSoNgauNhien( Math.floor(Math.random() * 100) + 1);
        setLuotDoan(10);
        setKetQua(null);
        setSoDoan(null);
        setHetGame(false);
    };

    return (
        <Card style={{ maxWidth: 500, margin: 'auto' }}>
            <Title level={3}> Trò Chơi Đoán Số: Hãy đoán 1 số từ 1 đến 100</Title>
            <Space direction="vertical" style={{ width: '100%' }}>
                <Text>{ketQua}</Text>
                <Text strong>Lượt còn lại: {luotDoan}</Text>
                <InputNumber
                    style={{ width: '100%' }}
                    min={1}
                    max={100}
                    value={soDoan}
                    onChange={(value) => setSoDoan(value)}
                    disabled={hetGame}
                />

                <Button
                    type="primary"
                    onClick={xuLyDoan}
                    disabled={hetGame}
                >
                    Đoán
                </Button>

                {hetGame && (
                    <Button onClick={choiLai}>
                        Chơi lại
                    </Button>
                )}
            </Space>
        </Card>
    );
}

export default DoanSoNgauNhien;