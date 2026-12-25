'use client';
import { notFound } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useToast } from '../context/useToast';

export default function ProfilePage() {
  if (process.env.NODE_ENV === 'production') notFound();

  const { profile, updateProfile, hydrated } = usePortfolio();
  const [form, setForm] = useState({ name: '', bio: '', email: '' });
  const [toast, showToast] = useToast();
  const fileInputRef = useRef(null);

  // Sync form with localStorage data once hydrated
  useEffect(() => {
    if (hydrated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- runs once, after the saved profile loads
      setForm({
        name: profile.name || '',
        bio: profile.bio || '',
        email: profile.email || '',
      });
    }
  }, [hydrated]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('กรุณาเลือกไฟล์รูปภาพ', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (updateProfile({ avatar: ev.target.result })) showToast('เปลี่ยนรูปแล้ว');
      else showToast('บันทึกรูปไม่สำเร็จ ลองใช้ไฟล์ที่เล็กกว่า 3 MB', 'error');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, name: form.name.trim() };
    if (!data.name) return;
    if (updateProfile(data)) showToast('บันทึกโปรไฟล์แล้ว');
    else showToast('บันทึกไม่สำเร็จ พื้นที่ในเบราว์เซอร์เต็มหรือถูกปิดไว้', 'error');
  };

  const initials = (form.name || '?')
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?';

  return (
    <main className="wrap-narrow main">
      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}

      <div className="admin-header">
        <h1 className="page-title">โปรไฟล์</h1>
        <p className="page-sub">ตั้งชื่อ คำแนะนำตัว และรูปที่จะแสดงในพอร์ตโฟลิโอ</p>
      </div>

      <div className="profile-card">
        {/* Avatar upload */}
        <div className="avatar-section">
          <div
            className="avatar-wrapper"
            onClick={handleAvatarClick}
            role="button"
            tabIndex={0}
            aria-label="เปลี่ยนรูปโปรไฟล์"
            onKeyDown={e => e.key === 'Enter' && handleAvatarClick()}
          >
            {profile.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element -- a data URL from this browser
              <img src={profile.avatar} alt="รูปโปรไฟล์" className="avatar-img" />
            ) : (
              <div className="avatar-initials">{initials}</div>
            )}
            <div className="avatar-overlay">เปลี่ยนรูป</div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          {profile.avatar && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => { updateProfile({ avatar: null }); showToast('ลบรูปแล้ว'); }}
            >
              ลบรูป
            </button>
          )}
          <p className="avatar-hint">คลิกเพื่อเปลี่ยนรูป</p>
        </div>

        {/* Profile form */}
        <form onSubmit={handleSubmit} className="project-form profile-form">
          <div className="form-group">
            <label className="form-label" htmlFor="pname">ชื่อที่แสดง *</label>
            <input
              id="pname"
              name="name"
              className="form-input"
              placeholder="ชื่อ นามสกุล"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="bio">แนะนำตัว</label>
            <textarea
              id="bio"
              name="bio"
              className="form-input form-textarea"
              placeholder="เล่าเกี่ยวกับตัวคุณ ความถนัด และงานที่ทำ"
              rows={4}
              value={form.bio}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">อีเมล</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="hello@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">บันทึกโปรไฟล์</button>
          </div>
        </form>
      </div>
    </main>
  );
}
