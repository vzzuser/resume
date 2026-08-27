const fs = require('fs');

const code = `import React from 'react';
import { Plus, Trash2, RotateCcw, UploadCloud, Edit3 } from 'lucide-react';
import { resumeData as initialData } from './data';

const EditorPanel = ({ data, setData }) => {
  const handleChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleContactChange = (field, value) => {
    setData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }));
  };

  const handleArrayChange = (arrayName, index, field, value) => {
    setData((prev) => {
      const newArray = [...prev[arrayName]];
      newArray[index] = { ...newArray[index], [field]: value };
      return { ...prev, [arrayName]: newArray };
    });
  };

  const handleExperienceItemChange = (expIndex, itemIndex, value) => {
    setData((prev) => {
      const newExp = [...prev.experience];
      const newItems = [...newExp[expIndex].items];
      newItems[itemIndex] = value;
      newExp[expIndex] = { ...newExp[expIndex], items: newItems };
      return { ...prev, experience: newExp };
    });
  };

  const addExperienceItem = (expIndex) => {
    setData((prev) => {
      const newExp = [...prev.experience];
      newExp[expIndex].items.push("ระบุรายละเอียดงานใหม่");
      return { ...prev, experience: newExp };
    });
  };

  const removeExperienceItem = (expIndex, itemIndex) => {
    setData((prev) => {
      const newExp = [...prev.experience];
      newExp[expIndex].items = newExp[expIndex].items.filter((_, i) => i !== itemIndex);
      return { ...prev, experience: newExp };
    });
  };

  const addExperience = () => {
    setData((prev) => ({
      ...prev,
      experience: [...prev.experience, { year: 'YYYY - YYYY', items: ['ระบุรายละเอียด'] }]
    }));
  };

  const removeExperience = (index) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const handleSoftSkillChange = (index, value) => {
    setData((prev) => {
      const newSkills = { ...prev.skills };
      newSkills.soft = [...newSkills.soft];
      newSkills.soft[index] = value;
      return { ...prev, skills: newSkills };
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData((prev) => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const resetData = () => {
    if(confirm('ต้องการล้างข้อมูลที่แก้ไว้ และกลับไปใช้ข้อมูลเริ่มต้นหรือไม่?')) {
      setData(initialData);
    }
  };

  return (
    <div className="editor-panel-modern">
      <div className="editor-header">
        <h2 className="editor-title">
          <Edit3 size={18} /> Resume Editor
        </h2>
        <button onClick={resetData} className="btn-reset" title="คืนค่าเริ่มต้น">
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="editor-content">
        <div className="editor-card profile-upload-card">
          <div className="profile-image-preview">
            <img src={data.profileImage || '/profile.jpg'} alt="Profile" />
            <label className="upload-btn">
              <UploadCloud size={16} /> เปลี่ยนรูปภาพ
              <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
            </label>
          </div>
        </div>

        <div className="editor-card">
          <h3 className="section-title">ข้อมูลส่วนตัว (Personal Info)</h3>
          <div className="form-group">
            <label>ชื่อ - นามสกุล (EN)</label>
            <input value={data.nameEn || ''} onChange={e => handleChange('nameEn', e.target.value)} />
          </div>
          <div className="form-group">
            <label>ชื่อ - นามสกุล (TH)</label>
            <input value={data.name || ''} onChange={e => handleChange('name', e.target.value)} />
          </div>
          <div className="form-group">
            <label>ตำแหน่งงาน (Job Title)</label>
            <input value={data.jobTitle || ''} onChange={e => handleChange('jobTitle', e.target.value)} />
          </div>
          <div className="form-group">
            <label>ประวัติย่อ (Profile)</label>
            <textarea rows="4" value={data.profile || ''} onChange={e => handleChange('profile', e.target.value)} />
          </div>
        </div>

        <div className="editor-card">
          <h3 className="section-title">ข้อมูลติดต่อ (Contact)</h3>
          <div className="form-group">
            <label>เบอร์โทร</label>
            <input value={data.contact.phone || ''} onChange={e => handleContactChange('phone', e.target.value)} />
          </div>
          <div className="form-group">
            <label>อีเมล</label>
            <input value={data.contact.email || ''} onChange={e => handleContactChange('email', e.target.value)} />
          </div>
          <div className="form-group">
            <label>ที่อยู่</label>
            <textarea rows="2" value={data.contact.address || ''} onChange={e => handleContactChange('address', e.target.value)} />
          </div>
        </div>

        <div className="editor-card">
          <h3 className="section-title">การศึกษา (Education)</h3>
          {data.education.map((edu, i) => (
            <div key={i} className="array-item-card">
              <input placeholder="ปี (เช่น 2555 - 2559)" value={edu.year} onChange={e => handleArrayChange('education', i, 'year', e.target.value)} />
              <input placeholder="วุฒิการศึกษา" value={edu.degree} onChange={e => handleArrayChange('education', i, 'degree', e.target.value)} />
              <input placeholder="สถาบัน" value={edu.school} onChange={e => handleArrayChange('education', i, 'school', e.target.value)} />
            </div>
          ))}
        </div>

        <div className="editor-card">
          <div className="flex-between">
            <h3 className="section-title">ประสบการณ์ (Experience)</h3>
            <button onClick={addExperience} className="btn-add"><Plus size={14} /> เพิ่มประสบการณ์</button>
          </div>
          
          {data.experience.map((exp, i) => (
            <div key={i} className="array-item-card experience-card">
              <div className="flex-between mb-2">
                <input placeholder="ปี (เช่น 2020 - ปัจจุบัน)" value={exp.year} onChange={e => handleArrayChange('experience', i, 'year', e.target.value)} style={{ width: 'calc(100% - 40px)' }} />
                <button onClick={() => removeExperience(i)} className="btn-remove-icon"><Trash2 size={16} /></button>
              </div>
              <div className="field-label">รายละเอียดงาน:</div>
              {exp.items.map((item, j) => (
                <div key={j} className="flex-between mb-1 gap-1">
                  <input value={item} onChange={e => handleExperienceItemChange(i, j, e.target.value)} />
                  <button onClick={() => removeExperienceItem(i, j)} className="btn-remove-text">✖</button>
                </div>
              ))}
              <button onClick={() => addExperienceItem(i)} className="btn-add-text">+ เพิ่มรายละเอียด</button>
            </div>
          ))}
        </div>

        <div className="editor-card">
          <h3 className="section-title">ทักษะด้านบุคคล (Soft Skills)</h3>
          {data.skills.soft.map((skill, i) => (
            <div key={i} className="mb-2">
              <input value={skill} onChange={e => handleSoftSkillChange(i, e.target.value)} />
            </div>
          ))}
        </div>

        <div className="auto-save-text">
          ✅ ข้อมูลจะถูกบันทึกอัตโนมัติในเบราว์เซอร์
        </div>
      </div>
    </div>
  );
};

export default EditorPanel;
`;

fs.writeFileSync('src/EditorPanel.jsx', code);

let css = fs.readFileSync('src/App.css', 'utf8');

const newStyles = `

/* Modern Editor Styles */
.editor-panel-modern {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #f8fafc;
  font-family: 'Inter', 'Sarabun', sans-serif;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  background: white;
  border-bottom: 1px solid #e2e8f0;
  position: sticky;
  top: 0;
  z-index: 20;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.editor-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-reset {
  background: #f1f5f9;
  color: #64748b;
  border: 1px solid #e2e8f0;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-reset:hover {
  background: #e2e8f0;
  color: #0f172a;
}

.editor-content {
  padding: 20px;
  overflow-y: auto;
  flex: 1;
}

.editor-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03);
  border: 1px solid #f1f5f9;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--primary-green);
  margin-top: 0;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label, .field-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 6px;
}

.form-group input, 
.form-group textarea,
.array-item-card input {
  width: 100%;
  padding: 10px 12px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  color: #1e293b;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.form-group textarea {
  resize: vertical;
}

.form-group input:focus, 
.form-group textarea:focus,
.array-item-card input:focus {
  outline: none;
  border-color: var(--primary-green);
  background-color: white;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

/* Profile Upload Card */
.profile-upload-card {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px !important;
}

.profile-image-preview {
  position: relative;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  overflow: visible;
}

.profile-image-preview img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
}

.upload-btn {
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--primary-green);
  color: white;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.3);
  transition: all 0.2s;
  white-space: nowrap;
}

.upload-btn:hover {
  background: #059669;
  transform: translateX(-50%) translateY(-2px);
}

.array-item-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.experience-card {
  border-left: 3px solid var(--primary-green);
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.gap-1 { gap: 8px; }
.mb-1 { margin-bottom: 8px; }
.mb-2 { margin-bottom: 12px; }

.btn-add {
  background: #dcfce7;
  color: #166534;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-add:hover {
  background: #bbf7d0;
}

.btn-remove-icon {
  background: #fee2e2;
  color: #b91c1c;
  border: none;
  border-radius: 6px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-remove-icon:hover {
  background: #fca5a5;
}

.btn-remove-text {
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 0 5px;
  transition: color 0.2s;
}

.btn-remove-text:hover {
  color: #ef4444;
}

.btn-add-text {
  background: none;
  border: none;
  color: var(--primary-green);
  font-size: 12px;
  font-weight: 600;
  padding: 0;
  margin-top: 5px;
  cursor: pointer;
}

.btn-add-text:hover {
  text-decoration: underline;
}

.auto-save-text {
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  color: #10b981;
  padding: 15px;
  background: #dcfce7;
  border-radius: 8px;
  margin-top: 20px;
}
`;

fs.writeFileSync('src/App.css', css + newStyles);

