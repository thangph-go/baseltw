import { Table, Button, Modal, Form, Input, InputNumber } from "antd"
import { useLocalStorageState } from "@/hooks/useLocalStorageState"
import { MonHoc } from "../types/types"
import { useState } from "react"

export default function MonHocPage() {

  const [data, setData] =
    useLocalStorageState<MonHoc[]>("monhoc", [])

  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()

  const columns = [
    { title: "Mã môn", dataIndex: "maMon" },
    { title: "Tên môn", dataIndex: "tenMon" },
    { title: "Tín chỉ", dataIndex: "tinChi" }
  ]

  return (
    <div>

      <Button
        type="primary"
        onClick={() => setOpen(true)}
      >
        Thêm môn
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
                ...values
              }
            ])

            form.resetFields()
            setOpen(false)
          })
        }}
      >

        <Form form={form} layout="vertical">

          <Form.Item name="maMon" label="Mã môn">
            <Input />
          </Form.Item>

          <Form.Item name="tenMon" label="Tên môn">
            <Input />
          </Form.Item>

          <Form.Item name="tinChi" label="Tín chỉ">
            <InputNumber />
          </Form.Item>

        </Form>

      </Modal>

    </div>
  )
}