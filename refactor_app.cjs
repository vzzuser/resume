const fs = require('fs');

// 1. Update App.jsx
let app = fs.readFileSync('src/App.jsx', 'utf8');

// Change import
app = app.replace("import { resumeData } from './data';", "import { resumeData as initialData } from './data';\nimport EditorPanel from './EditorPanel';\nimport { useState, useEffect } from 'react';");

// Replace all resumeData inside templates with props.data
app = app.replace(/resumeData/g, 'props.data');

// But fix the import back which was accidentally changed to props.data
app = app.replace("import { props.data as initialData }", "import { resumeData as initialData }");

// Replace the main App function
const newAppFunction = `
function App() {
  // Load data from localStorage or fallback to initialData
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialData;
      }
    }
    return initialData;
  });

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(data));
  }, [data]);

  // Download handler
  const downloadImage = (ref, filename) => {
    if (ref.current === null) return;
    toPng(ref.current, { cacheBust: true, pixelRatio: 2, quality: 1.0 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = filename;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
      });
  };

  const refs = [
    useRef(null), useRef(null), useRef(null), useRef(null),
    useRef(null), useRef(null), useRef(null), useRef(null),
    useRef(null), useRef(null), useRef(null), useRef(null),
    useRef(null), useRef(null), useRef(null), useRef(null)
  ];

  const templates = [
    Template1, Template2, Template3, Template4,
    Template5, Template6, Template7, Template8,
    Template9, Template10, Template11, Template12,
    Template13, Template14, Template15, Template16
  ];

  return (
    <div className="app-container">
      <div className="editor-panel">
        <EditorPanel data={data} setData={setData} />
      </div>
      <div className="preview-panel">
        <div className="app-header">
          <h1>Resume Builder</h1>
          <p>อัปเดตข้อมูลด้านซ้าย แล้วพรีวิวเรซูเม่ทั้ง 16 รูปแบบด้านขวาได้ทันที!</p>
        </div>
        <div className="resume-grid">
          {templates.map((Template, i) => (
            <div className="resume-wrapper" key={i}>
              <div className="resume-actions">
                <h2 className="resume-title">Template {i + 1}</h2>
                <button className="btn-download" onClick={() => downloadImage(refs[i], \`resume-t\${i + 1}.png\`)}>
                  <Download size={16} /> ดาวน์โหลด
                </button>
              </div>
              <div className="resume-preview-box">
                <div className="resume-scale-wrapper"><Template ref={refs[i]} data={data} /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
`;

// Extract everything before `function App() {`
const appLines = app.split('function App() {');
const templatesCode = appLines[0];

fs.writeFileSync('src/App.jsx', templatesCode + newAppFunction);

// 2. Add styles to App.css
let css = fs.readFileSync('src/App.css', 'utf8');
css += `
/* Split Screen Layout */
body { margin: 0; padding: 0; overflow: hidden; }
.app-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: #f8fafc;
}
.editor-panel {
  width: 400px;
  min-width: 400px;
  height: 100%;
  overflow-y: auto;
  background: white;
  border-right: 1px solid #e2e8f0;
  padding: 0;
  box-shadow: 2px 0 10px rgba(0,0,0,0.05);
  z-index: 10;
}
.preview-panel {
  flex: 1;
  height: 100%;
  overflow-y: auto;
  padding: 20px;
}
.app-header {
  text-align: center;
  margin-bottom: 20px;
}
.app-header h1 {
  color: var(--primary-green);
  margin-bottom: 5px;
}
.app-header p {
  color: #64748b;
}
`;
fs.writeFileSync('src/App.css', css);
