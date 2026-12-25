"use client";
import { notFound } from "next/navigation";
import { useState } from "react";
import { copyText } from "../components/home/PageShell";
import { usePortfolio } from "../context/PortfolioContext";
import { useToast } from "../context/useToast";

const EMPTY_FORM = { name: "", description: "", url: "" };
const SAVE_FAILED = "บันทึกไม่สำเร็จ พื้นที่ในเบราว์เซอร์เต็มหรือถูกปิดไว้";

export default function AdminPage() {
  if (process.env.NODE_ENV === "production") notFound();

  const { projects, addProject, updateProject, deleteProject } = usePortfolio();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [toast, showToast] = useToast();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showExport, setShowExport] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, name: form.name.trim() };
    if (!data.name) return;
    const editing = editingId !== null;
    const saved = editing ? updateProject(editingId, data) : addProject(data);
    if (!saved) {
      showToast(SAVE_FAILED, "error");
      return;
    }
    showToast(editing ? "บันทึกการแก้ไขแล้ว" : "เพิ่มโปรเจกต์แล้ว");
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleEdit = (project) => {
    setEditingId(project.id);
    setForm({
      name: project.name,
      description: project.description,
      url: project.url,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = () => {
    setDeleteTarget(null);
    if (!deleteProject(deleteTarget)) {
      showToast(SAVE_FAILED, "error");
      return;
    }
    if (editingId === deleteTarget) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
    showToast("ลบโปรเจกต์แล้ว", "error");
  };

  // Export every field, including the ones this form does not edit.
  const exportCode = projects
    .map((p) => `  ${JSON.stringify(p, null, 2).replace(/\n/g, "\n  ")},`)
    .join("\n");

  const handleCopyExport = async () => {
    const text = `export const SAMPLE_PROJECTS = [\n${exportCode}\n];`;
    if (!(await copyText(text))) {
      showToast("คัดลอกไม่สำเร็จ เลือกโค้ดแล้วคัดลอกเอง", "error");
      return;
    }
    showToast("คัดลอกแล้ว นำไปวางใน data/projects.js แล้ว redeploy");
    setShowExport(false);
  };

  return (
    <main className="wrap-narrow main">
      {/* Toast notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}

      {/* Export modal */}
      {showExport && (
        <div className="modal-overlay" onClick={() => setShowExport(false)}>
          <div
            className="modal export-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>ส่งออกโปรเจกต์เป็นโค้ด</h3>
            <p>
              คัดลอกโค้ดนี้ไปวางแทน <code>SAMPLE_PROJECTS</code> ใน{" "}
              <code>app/data/projects.js</code> แล้ว push ขึ้น Vercel
              ข้อมูลจะฝังอยู่ใน repo ถาวร ไม่หายเมื่อ redeploy
            </p>
            <pre className="export-code">{`export const SAMPLE_PROJECTS = [\n${exportCode}\n];`}</pre>
            <div className="modal-actions">
              <button
                className="btn btn-ghost"
                onClick={() => setShowExport(false)}
              >
                ปิด
              </button>
              <button className="btn btn-primary" onClick={handleCopyExport}>
                คัดลอก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteTarget !== null && (
        <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>ลบโปรเจกต์นี้?</h3>
            <p>
              โปรเจกต์จะถูกลบถาวรและกู้คืนไม่ได้
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-ghost"
                onClick={() => setDeleteTarget(null)}
              >
                ยกเลิก
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                ลบ
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="admin-header">
        <h1 className="page-title">
          {editingId !== null ? "แก้ไขโปรเจกต์" : "เพิ่มโปรเจกต์ใหม่"}
        </h1>
        <p className="page-sub">
          {editingId !== null
            ? "แก้รายละเอียดของโปรเจกต์ด้านล่าง"
            : "กรอกรายละเอียดเพื่อเพิ่มโปรเจกต์ลงในพอร์ตโฟลิโอ"}
        </p>
      </div>

      {/* Form */}
      <div className="form-card">
        <form onSubmit={handleSubmit} className="project-form">
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              ชื่อโปรเจกต์ *
            </label>
            <input
              id="name"
              name="name"
              className="form-input"
              placeholder="เช่น ระบบจองห้องประชุม"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">
              รายละเอียด
            </label>
            <textarea
              id="description"
              name="description"
              className="form-input form-textarea"
              placeholder="โปรเจกต์นี้ทำอะไร และใช้เทคโนโลยีอะไรบ้าง"
              rows={3}
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="url">
              ลิงก์โปรเจกต์
            </label>
            <input
              id="url"
              name="url"
              type="url"
              className="form-input"
              placeholder="https://your-project.com"
              value={form.url}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            {editingId !== null && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleCancel}
              >
                ยกเลิก
              </button>
            )}
            <button type="submit" className="btn btn-primary">
              {editingId !== null ? "บันทึก" : "+ เพิ่มโปรเจกต์"}
            </button>
          </div>
        </form>
      </div>

      {/* Project list */}
      <div className="admin-list-header">
        <h2>
          โปรเจกต์ทั้งหมด
          <span className="badge">{projects.length}</span>
        </h2>
        {projects.length > 0 && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setShowExport(true)}
          >
            ส่งออกเป็นโค้ด
          </button>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📁</div>
          <p>ยังไม่มีโปรเจกต์ เพิ่มชิ้นแรกได้ที่ฟอร์มด้านบน</p>
        </div>
      ) : (
        <div className="admin-list">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`admin-item${editingId === project.id ? " editing" : ""}`}
            >
              <div className="admin-item-info">
                <p className="admin-item-name">{project.name}</p>
                {project.description && (
                  <p className="admin-item-desc">{project.description}</p>
                )}
                {project.url && (
                  <a
                    className="admin-item-url"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.url}
                  </a>
                )}
              </div>
              <div className="admin-item-actions">
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleEdit(project)}
                  disabled={editingId === project.id}
                >
                  {editingId === project.id ? "กำลังแก้ไข" : "แก้ไข"}
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => setDeleteTarget(project.id)}
                >
                  ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
