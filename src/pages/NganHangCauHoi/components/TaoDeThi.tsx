import { useState } from "react";
import { Card, Select, InputNumber, Button, Tag, message, Row, Col } from "antd";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";

import { CauHoi, KhoiKienThuc, MonHoc } from "@/types";

const TaoDeThi = () => {

  const [questions] =
    useLocalStorageState<CauHoi[]>("cauhoi", [])

  const [subjects] =
    useLocalStorageState<MonHoc[]>("monhoc", [])

  const [blocks] =
    useLocalStorageState<KhoiKienThuc[]>("khoi", [])

  const [monHocId, setMonHocId] =
    useState<number>()

  const [total, setTotal] =
    useState<number>(0)

  const [result, setResult] =
    useState<CauHoi[]>([])

  const [levelConfig, setLevelConfig] =
    useState({
      "Dễ": 0,
      "Trung bình": 0,
      "Khó": 0,
      "Rất khó": 0
    })

  const [blockConfig, setBlockConfig] =
    useState<Record<number, number>>({})

  const randomPick = (arr: CauHoi[], n: number) =>
    [...arr]
      .sort(() => 0.5 - Math.random())
      .slice(0, n)

  const generateExam = () => {

    if (!monHocId) {
      message.error("Chọn môn học")
      return
    }

    if (total === 0) {
      message.error("Nhập tổng số câu")
      return
    }

    const sumLevel =
      Object.values(levelConfig)
        .reduce((a, b) => a + b, 0)

    const sumBlock =
      Object.values(blockConfig)
        .reduce((a, b) => a + b, 0)

    if (sumLevel !== total) {
      message.error(
        "Tổng số câu theo mức độ phải bằng tổng số câu"
      )
      return
    }

    if (sumBlock !== total) {
      message.error(
        "Tổng số câu theo khối phải bằng tổng số câu"
      )
      return
    }

    const pool =
      questions.filter(q => q.monHocId === monHocId)

    if (pool.length < total) {
      message.error("Ngân hàng câu hỏi không đủ")
      return
    }

    let exam: CauHoi[] = []
    let remainingPool = [...pool]

    for (const level in levelConfig) {

      const need = levelConfig[level as keyof typeof levelConfig]

      if (need === 0) continue

      const levelPool =
        remainingPool.filter(q => q.mucDo === level)

      if (levelPool.length < need) {

        message.error(`Không đủ câu ${level}`)

        return
      }

      const selected =
        randomPick(levelPool, need)

      exam.push(...selected)

      remainingPool =
        remainingPool.filter(
          q => !selected.includes(q)
        )

    }

    for (const blockId in blockConfig) {

      const need = blockConfig[Number(blockId)]

      if (need === 0) continue

      const count =
        exam.filter(
          q => q.khoiKienThucId === Number(blockId)
        ).length

      if (count < need) {

        const name =
          blocks.find(b => b.id === Number(blockId))?.name

        message.error(
          `Không đủ câu thuộc khối ${name}`
        )

        return
      }

    }

    setResult(exam)

    message.success("Tạo đề thi thành công")

  }

  const getColor = (level: string) => {

    switch (level) {

      case "Dễ":
        return "green"

      case "Trung bình":
        return "gold"

      case "Khó":
        return "red"

      case "Rất khó":
        return "purple"

      default:
        return "blue"

    }

  }

  return (

    <div>

      <h2>Tạo đề thi</h2>


      <Select
        placeholder="Chọn môn học"
        style={{ width: 300, marginBottom: 20 }}
        onChange={setMonHocId}
        options={subjects.map(s => ({
          value: s.id,
          label: s.tenMon
        }))}
      />

      <Card style={{ marginBottom: 20 }}>

        <b>Tổng số câu</b>

        <InputNumber
          min={1}
          value={total}
          onChange={(v) => setTotal(v || 0)}
        />

      </Card>


      <Card title="Phân bố mức độ" style={{ marginBottom: 20 }}>

        <Row gutter={16}>

          {Object.keys(levelConfig).map(level => (

            <Col key={level} span={6}>

              <p>{level}</p>

              <InputNumber
                min={0}
                value={levelConfig[level as keyof typeof levelConfig]}
                onChange={(v) =>
                  setLevelConfig({
                    ...levelConfig,
                    [level]: v || 0
                  })
                }
              />

            </Col>

          ))}

        </Row>

      </Card>


      <Card title="Phân bố khối kiến thức">

        <Row gutter={16}>

          {blocks.map(block => (

            <Col key={block.id} span={6}>

              <p>{block.name}</p>

              <InputNumber
                min={0}
                value={blockConfig[block.id] || 0}
                onChange={(v) =>
                  setBlockConfig({
                    ...blockConfig,
                    [block.id]: v || 0
                  })
                }
              />

            </Col>

          ))}

        </Row>

      </Card>

      <Button
        type="primary"
        onClick={generateExam}
        style={{ marginTop: 20 }}
      >
        Tạo đề thi
      </Button>

      {result.length > 0 && (

        <Card
          title="Đề thi"
          style={{ marginTop: 30 }}
        >

          {result.map((q, index) => (

            <Card
              key={q.id}
              style={{ marginBottom: 10 }}
            >

              <b>Câu {index + 1}</b>

              <p>{q.noiDung}</p>

              <Tag color={getColor(q.mucDo)}>
                {q.mucDo}
              </Tag>

            </Card>

          ))}

        </Card>

      )}

    </div>

  )

}

export default TaoDeThi;