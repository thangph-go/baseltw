import { Table, Button, Modal, Form, Input, Select } from "antd"
import { useLocalStorageState } from "@/hooks/useLocalStorageState"
import { CauHoi, MonHoc, KhoiKienThuc } from "../types/types"
import { useState } from "react"

export default function CauHoiPage() {

  const [data, setData] =
    useLocalStorageState<CauHoi[]>("cauhoi", [])

  const [subjects] =
    useLocalStorageState<MonHoc[]>("monhoc", [])

  const [blocks] =
    useLocalStorageState<KhoiKienThuc[]>("khoi", [])

  const [open, setOpen] = useState(false)

  const [form] = Form.useForm()

    const [filterSubject, setFilterSubject] = useState<number | undefined>();
    const [filterBlock, setFilterBlock] = useState<number | undefined>();
    const [filterLevel, setFilterLevel] = useState<string | undefined>();

    const filteredData = data.filter(q =>
        (!filterSubject || q.monHocId === filterSubject) &&
        (!filterBlock || q.khoiKienThucId === filterBlock) &&
        (!filterLevel || q.mucDo === filterLevel)
    )

    const columns = [
    {
        title: "STT",
        render: (_: any, __: any, index: number) => index + 1
    },
    {
        title: "Môn học",
        dataIndex: "monHocId",
        render: (monHocId: number) => {
        const subject = subjects.find(s => s.id === monHocId)
        return subject ? subject.tenMon : ""
        }
    },
    {
        title: "Khối kiến thức",
        dataIndex: "khoiKienThucId",
        render: (khoiKienThucId: number) => {
        const block = blocks.find(b => b.id === khoiKienThucId)
        return block ? block.name : ""
        }
    },
    {
        title: "Mức độ",
        dataIndex: "mucDo"
    },
    {
        title: "Nội dung",
        dataIndex: "noiDung"
    }
    ]

  return (
    <div>

        <Button
            type="primary"
            onClick={() => setOpen(true)}
        >
            Thêm câu hỏi
        </Button>


        <div style={{ marginTop: 10, marginBottom: 10, display: "flex", gap: 10 }}>

            <Select
                placeholder="Môn học"
                allowClear
                style={{ width: 200 }}
                onChange={(value) => setFilterSubject(value)}
                options={subjects.map(s => ({
                value: s.id,
                label: s.tenMon
                }))}
            />

            <Select
                placeholder="Khối kiến thức"
                allowClear
                style={{ width: 200 }}
                onChange={(value) => setFilterBlock(value)}
                options={blocks.map(b => ({
                value: b.id,
                label: b.name
                }))}
            />

            <Select
                placeholder="Mức độ"
                allowClear
                style={{ width: 200 }}
                onChange={(value) => setFilterLevel(value)}
                options={[
                { value: "Dễ" },
                { value: "Trung bình" },
                { value: "Khó" },
                { value: "Rất khó" }
                ]}
            />

            <Button onClick={() => {
                setFilterSubject(undefined)
                setFilterBlock(undefined)
                setFilterLevel(undefined)
            }}>
                Reset
            </Button>

        </div>


      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredData}
      />

      <Modal
        visible={open}
        onCancel={() => setOpen(false)}
        onOk={() => {

          form.validateFields().then(values => {

            setData([
              ...data,
              {
                id: Date.now(),
                ...values
              }
            ])

            setOpen(false)
          })
        }}
      >

        <Form form={form} layout="vertical">

          <Form.Item name="monHocId" label="Môn">
            <Select
              options={subjects.map(i => ({
                value: i.id,
                label: i.tenMon
              }))}
            />
          </Form.Item>

          <Form.Item name="khoiId" label="Khối">
            <Select
              options={blocks.map(i => ({
                value: i.id,
                label: i.name
              }))}
            />
          </Form.Item>

          <Form.Item name="mucDo" label="Mức độ">
            <Select
              options={[
                { value: "Dễ" },
                { value: "Trung bình" },
                { value: "Khó" },
                { value: "Rất khó" }
              ]}
            />
          </Form.Item>

          <Form.Item name="noiDung" label="Nội dung">
            <Input.TextArea />
          </Form.Item>

        </Form>

      </Modal>

    </div>
  )
}