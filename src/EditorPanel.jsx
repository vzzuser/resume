import React from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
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
    <div style={{ padding: '20px', fontFamily: "'Sarabun', sans-serif" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>
        <h2 style={{ margin: 0, color: '#0f172a' }}>📝 แก้ไขข้อมูล</h2>
        <button 
          onClick={resetData}
          style={{ background: '#f1f5f9', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px' }}>
          <RotateCcw size={14} /> คืนค่าเดิม
        </button>
      </div>

      
      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={labelStyle}>รูปโปรไฟล์ (Profile Image)</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
            <img src={data.profileImage || '/profile.jpg'} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ fontSize: '12px' }} />
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={labelStyle}>ชื่อ - นามสกุล (EN)</label>
        <input style={inputStyle} value={data.nameEn || ''} onChange={e => handleChange('nameEn', e.target.value)} />
      </div>

      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={labelStyle}>ชื่อ - นามสกุล (TH)</label>
        <input style={inputStyle} value={data.name || ''} onChange={e => handleChange('name', e.target.value)} />
      </div>

      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={labelStyle}>ตำแหน่งงาน (Job Title)</label>
        <input style={inputStyle} value={data.jobTitle || ''} onChange={e => handleChange('jobTitle', e.target.value)} />
      </div>

      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={labelStyle}>ประวัติส่วนตัว (Profile)</label>
        <textarea style={{...inputStyle, minHeight: '80px', resize: 'vertical'}} value={data.profile || ''} onChange={e => handleChange('profile', e.target.value)} />
      </div>

      <h3 style={sectionTitleStyle}>ข้อมูลติดต่อ (Contact)</h3>
      <div className="form-group" style={{ marginBottom: '10px' }}>
        <label style={labelStyle}>เบอร์โทร</label>
        <input style={inputStyle} value={data.contact.phone || ''} onChange={e => handleContactChange('phone', e.target.value)} />
      </div>
      <div className="form-group" style={{ marginBottom: '10px' }}>
        <label style={labelStyle}>อีเมล</label>
        <input style={inputStyle} value={data.contact.email || ''} onChange={e => handleContactChange('email', e.target.value)} />
      </div>
      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={labelStyle}>ที่อยู่</label>
        <textarea style={{...inputStyle, minHeight: '60px'}} value={data.contact.address || ''} onChange={e => handleContactChange('address', e.target.value)} />
      </div>

      <h3 style={sectionTitleStyle}>การศึกษา (Education)</h3>
      {data.education.map((edu, i) => (
        <div key={i} style={{ borderLeft: '3px solid #10b981', paddingLeft: '10px', marginBottom: '15px', background: '#f8fafc', padding: '10px' }}>
          <input style={{...inputStyle, marginBottom: '5px'}} placeholder="ปี (เช่น 2555 - 2559)" value={edu.year} onChange={e => handleArrayChange('education', i, 'year', e.target.value)} />
          <input style={{...inputStyle, marginBottom: '5px'}} placeholder="วุฒิการศึกษา" value={edu.degree} onChange={e => handleArrayChange('education', i, 'degree', e.target.value)} />
          <input style={inputStyle} placeholder="สถาบัน" value={edu.school} onChange={e => handleArrayChange('education', i, 'school', e.target.value)} />
        </div>
      ))}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={sectionTitleStyle}>ประสบการณ์ (Experience)</h3>
        <button onClick={addExperience} style={{ background: '#10b981', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', fontSize: '12px' }}><Plus size={14} /></button>
      </div>
      
      {data.experience.map((exp, i) => (
        <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px', marginBottom: '15px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <input style={inputStyle} placeholder="ปี (เช่น 2020 - ปัจจุบัน)" value={exp.year} onChange={e => handleArrayChange('experience', i, 'year', e.target.value)} />
            <button onClick={() => removeExperience(i)} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', padding: '0 10px', cursor: 'pointer' }}><Trash2 size={14} /></button>
          </div>
          <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>รายละเอียดงาน:</div>
          {exp.items.map((item, j) => (
            <div key={j} style={{ display: 'flex', gap: '5px', marginBottom: '5px' }}>
              <input style={inputStyle} value={item} onChange={e => handleExperienceItemChange(i, j, e.target.value)} />
              <button onClick={() => removeExperienceItem(i, j)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>✖</button>
            </div>
          ))}
          <button onClick={() => addExperienceItem(i)} style={{ fontSize: '11px', color: '#10b981', background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginTop: '5px' }}>+ เพิ่มรายละเอียด</button>
        </div>
      ))}

      <h3 style={sectionTitleStyle}>ทักษะด้านบุคคล (Soft Skills)</h3>
      {data.skills.soft.map((skill, i) => (
        <div key={i} style={{ marginBottom: '5px' }}>
          <input style={inputStyle} value={skill} onChange={e => handleSoftSkillChange(i, e.target.value)} />
        </div>
      ))}

      <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '12px', color: '#94a3b8' }}>
        ข้อมูลจะถูกบันทึกอัตโนมัติในเบราว์เซอร์
      </div>
    </div>
  );
};

const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#475569', marginBottom: '4px' };
const inputStyle = { width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '14px', fontFamily: 'inherit', boxSizing: 'border-box' };
const sectionTitleStyle = { fontSize: '16px', color: '#10b981', borderBottom: '1px solid #e2e8f0', paddingBottom: '5px', marginTop: '25px', marginBottom: '15px' };

export default EditorPanel;
