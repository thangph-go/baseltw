import { Menu } from "antd"
import { useState } from "react"

import KhoiKienThucPage from "./components/KhoiKienThuc"
import MonHocPage from "./components/MonHoc"
import CauHoiPage from "./components/CauHoi"
import TaoDeThiPage from "./components/TaoDeThi"

const App = () => {

  const [page, setPage] = useState("khoi")

  return (
    <div style={{ padding: 20 }}>

      <Menu
        mode="horizontal"
        selectedKeys={[page]}
        onClick={(e) => setPage(e.key)}
        items={[
          { key: "khoi", label: "Khối kiến thức" },
          { key: "mon", label: "Môn học" },
          { key: "cauhoi", label: "Câu hỏi" },
          { key: "dethi", label: "Tạo đề thi" }
        ]}
      />

      <div style={{ marginTop: 20 }}>

        {page === "khoi" && <KhoiKienThucPage />}
        {page === "mon" && <MonHocPage />}
        {page === "cauhoi" && <CauHoiPage />}
        {page === "dethi" && <TaoDeThiPage />}

      </div>

    </div>
  )
};

export default App;