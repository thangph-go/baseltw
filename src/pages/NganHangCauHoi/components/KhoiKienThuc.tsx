import { Table, Button, Modal, Form, Input, Popconfirm } from "antd"
import { useLocalStorageState } from "@/hooks/useLocalStorageState"
import { KhoiKienThuc } from "../types/types"
import { useState } from "react"

export default function KhoiKienThucPage() {

  const [data, setData] =
    useLocalStorageState<KhoiKienThuc[]>("khoi", [])

  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()

  const columns = [
    {
      title: "STT",
      render: (_: any, __: any, index: number) => index + 1
    },
    {
      title: "Tên khối",
      dataIndex: "name"
    },
    {
      title: "Thao tác",
      render: (_: any, record: KhoiKienThuc) => (
        <Popconfirm
          title="Xóa?"
          onConfirm={() =>
            setData(data.filter(i => i.id !== record.id))
          }
        >
          <Button danger>Xóa</Button>
        </Popconfirm>
      )
    }
  ]

  return (
    <div>

      <Button
        type="primary"
        onClick={() => setOpen(true)}
      >
        Thêm khối
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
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
                name: values.name
              }
            ])

            form.resetFields()
            setOpen(false)
          })
        }}
      >

        <Form form={form}>
          <Form.Item
            name="name"
            label="Tên khối"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
        </Form>

      </Modal>

    </div>
  )
}