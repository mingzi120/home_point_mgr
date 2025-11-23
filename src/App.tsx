import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "@/pages/Home";
import { AdminLogin } from "@/pages/AdminLogin";
import { DataManage } from "@/pages/DataManage";
import { ProjectManage } from "@/pages/ProjectManage";

export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/manage" element={<DataManage />} />
          <Route path="/admin/projects" element={<ProjectManage />} />
          <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
        </Routes>
      </Router>
      <Toaster position="top-right" />
    </>
  );
}
