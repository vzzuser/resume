import React from 'react';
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

        <div className="editor-card">
          <h3 className="section-title">โทนสี (Color Theme)</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { id: 'emerald', color: '#10b981' },
              { id: 'blue', color: '#3b82f6' },
              { id: 'purple', color: '#8b5cf6' },
              { id: 'rose', color: '#f43f5e' },
              { id: 'slate', color: '#64748b' },
            ].map(theme => (
              <button
                key={theme.id}
                onClick={() => handleChange('themeColor', theme.id)}
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: theme.color,
                  border: data.themeColor === theme.id || (!data.themeColor && theme.id === 'emerald') ? '3px solid #1e293b' : 'none',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
                title={theme.id}
              />
            ))}
          </div>
        </div>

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
            <div key={i} className="form-group mb-2">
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
