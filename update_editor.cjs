const fs = require('fs');
let code = fs.readFileSync('src/EditorPanel.jsx', 'utf8');

const imageHandler = `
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
`;

// Inject the image handler after resetData function
code = code.replace("const resetData = () => {", imageHandler + "\n  const resetData = () => {");

const imageUI = `
      <div className="form-group" style={{ marginBottom: '15px' }}>
        <label style={labelStyle}>รูปโปรไฟล์ (Profile Image)</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
            <img src={data.profileImage || '/profile.jpg'} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ fontSize: '12px' }} />
        </div>
      </div>
`;

// Inject the image UI before the name field
code = code.replace("<div className=\"form-group\" style={{ marginBottom: '15px' }}>\n        <label style={labelStyle}>ชื่อ - นามสกุล (EN)</label>", imageUI + "\n      <div className=\"form-group\" style={{ marginBottom: '15px' }}>\n        <label style={labelStyle}>ชื่อ - นามสกุล (EN)</label>");

fs.writeFileSync('src/EditorPanel.jsx', code);
