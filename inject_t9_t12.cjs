const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');

const t9t12 = `
const Template9 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t9-container">
      <div className="t9-header-bg">
        <div className="t9-header-content">
          <img src="/profile.jpg" alt="Profile" className="t9-img" />
          <div>
            <div className="t9-name">{resumeData.name}</div>
            <div className="t9-job">{resumeData.jobTitle}</div>
            <div className="t9-contact">
              <span>{resumeData.contact.phone}</span>
              <span>|</span>
              <span>{resumeData.contact.email}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="t9-body">
        <div>
          <div className="t9-section-title">ประวัติส่วนตัว</div>
          <div className="profile-text">{resumeData.profile}</div>
          
          <div className="t9-section-title" style={{marginTop:'25px'}}>ทักษะความสามารถ</div>
          <div className="item-title mb-2">ทักษะวิชาชีพ</div>
          <ul className="item-bullets">
            <li>กฎหมาย OSH & ชี้บ่งอันตราย</li>
            <li>ประเมินความเสี่ยงโรงงาน</li>
          </ul>
          <div className="item-title mb-2" style={{marginTop:'15px'}}>ทักษะด้านบุคคล</div>
          <ul className="item-bullets">
            {resumeData.skills.soft.map((s,i)=><li key={i}>{s}</li>)}
          </ul>
        </div>
        <div>
          <div className="t9-section-title">ประสบการณ์ทำงาน</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <div className="t9-item-header">
                <span className="item-title">เจ้าหน้าที่ จป. วิชาชีพ</span>
                <span className="t9-item-date">{exp.year}</span>
              </div>
              <ul className="item-bullets">
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}

          <div className="t9-section-title" style={{marginTop:'25px'}}>การศึกษา</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="t9-item-header">
                <span className="item-title">{edu.degree}</span>
                <span className="t9-item-date" style={{background:'none', color:'#111827', padding:0}}>{edu.year}</span>
              </div>
              <div className="item-subtitle">{edu.school}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
));

const Template10 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t10-container">
      <div className="t10-paper">
        <div className="t10-tape"></div>
        <div className="t10-header">
          <div className="t10-img-box">
            <img src="/profile.jpg" alt="Profile" className="t10-img" />
            <div className="t10-img-tape"></div>
          </div>
          <div>
            <div className="t10-name">{resumeData.name}</div>
            <div className="t10-job">{resumeData.jobTitle}</div>
            <div className="t10-contact">
              📞 {resumeData.contact.phone} <br/> ✉️ {resumeData.contact.email} <br/> 📍 {resumeData.contact.address}
            </div>
          </div>
        </div>

        <div className="t10-grid">
          <div>
            <div className="t10-section-title">ประวัติส่วนตัว 😎</div>
            <div className="profile-text mb-2">{resumeData.profile}</div>

            <div className="t10-section-title" style={{marginTop:'15px'}}>ประวัติการศึกษา 🎓</div>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="mb-2">
                <div className="item-title">{edu.degree}</div>
                <div className="item-subtitle">{edu.school} ({edu.year})</div>
              </div>
            ))}
          </div>

          <div>
            <div className="t10-section-title">ประสบการณ์ทำงาน 💼</div>
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="mb-2">
                <div className="item-title">จป. วิชาชีพ ({exp.year})</div>
                <ul className="item-bullets">
                  {exp.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </div>
            ))}

            <div className="t10-section-title" style={{marginTop:'15px'}}>ทักษะ 💪</div>
            <ul className="item-bullets">
              <li>กฎหมายความปลอดภัย / ประเมินความเสี่ยง</li>
              {resumeData.skills.soft.map((s,i)=><li key={i}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
));

const Template11 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t11-container">
      <div className="t11-sidebar">
        <div className="t11-sidebar-top">
          <img src="/profile.jpg" alt="Profile" className="t11-img" />
          <div className="t11-section-title" style={{color:'white'}}>CONTACT</div>
          <div className="t11-contact-item"><Phone size={14} /> {resumeData.contact.phone}</div>
          <div className="t11-contact-item"><Mail size={14} /> <span style={{wordBreak:'break-all'}}>{resumeData.contact.email}</span></div>
          <div className="t11-contact-item"><MapPin size={14} /> {resumeData.contact.address}</div>
        </div>
        <div className="t11-sidebar-bottom">
          <div className="t11-section-title" style={{color:'white'}}>SKILLS</div>
          <div className="item-title mb-2">Hard Skills</div>
          <div className="t11-badge">กฎหมาย OSH</div>
          <div className="t11-badge">ชี้บ่งอันตราย</div>
          <div className="t11-badge">ประเมินความเสี่ยง</div>
          
          <div className="item-title mb-2" style={{marginTop:'15px'}}>Soft Skills</div>
          {resumeData.skills.soft.map((s,i)=><div key={i} className="t11-badge">{s}</div>)}
        </div>
      </div>
      <div className="t11-main">
        <div className="t11-name">{resumeData.name}</div>
        <div className="t11-job">{resumeData.jobTitle}</div>

        <div className="t11-section-title">PROFILE</div>
        <div className="profile-text mb-2">{resumeData.profile}</div>

        <div className="t11-section-title" style={{marginTop:'25px'}}>EXPERIENCE</div>
        {resumeData.experience.map((exp, i) => (
          <div key={i} className="mb-2">
            <div className="item-title" style={{display:'flex', justifyContent:'space-between'}}>
              <span>เจ้าหน้าที่ จป. วิชาชีพ</span>
              <span style={{color:'#ea580c'}}>{exp.year}</span>
            </div>
            <ul className="item-bullets">
              {exp.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}

        <div className="t11-section-title" style={{marginTop:'25px'}}>EDUCATION</div>
        {resumeData.education.map((edu, i) => (
          <div key={i} className="mb-2">
            <div className="item-title" style={{display:'flex', justifyContent:'space-between'}}>
              <span>{edu.degree}</span>
              <span style={{color:'#ea580c'}}>{edu.year}</span>
            </div>
            <div className="item-subtitle">{edu.school}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
));

const Template12 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t12-container">
      <div className="t12-header">
        <div className="t12-title-box">
          <div className="t12-name">{resumeData.name}</div>
          <div className="t12-job">{resumeData.jobTitle}</div>
        </div>
        <div className="t12-img-box">
          <img src="/profile.jpg" alt="Profile" className="t12-img" />
        </div>
      </div>

      <div className="t12-grid">
        <div>
          <div className="t12-section-title">Experience</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <div className="t12-item-header">
                <span className="item-title">Safety Officer</span>
                <span className="item-subtitle">{exp.year}</span>
              </div>
              <ul className="item-bullets">
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
          
          <div className="t12-section-title" style={{marginTop:'25px'}}>Profile</div>
          <div className="profile-text">{resumeData.profile}</div>
        </div>
        <div>
          <div className="t12-section-title">Contact</div>
          <div className="t12-contact">
            {resumeData.contact.phone} <br/> {resumeData.contact.email} <br/> {resumeData.contact.address}
          </div>

          <div className="t12-section-title" style={{marginTop:'25px'}}>Education</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2" style={{textAlign:'right'}}>
              <div className="item-title">{edu.degree}</div>
              <div className="item-subtitle">{edu.school}</div>
              <div className="item-subtitle" style={{color:'#9ca3af'}}>{edu.year}</div>
            </div>
          ))}

          <div className="t12-section-title" style={{marginTop:'25px'}}>Skills</div>
          <div className="t12-skills">
            <p>OSH Legislation <br/> Hazard Identification <br/> Risk Assessment</p>
            <p>{resumeData.skills.soft.join(' / ')}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
));

function App() {
`;

app = app.replace('function App() {', t9t12);

app = app.replace('const ref8 = useRef(null);', 'const ref8 = useRef(null);\n  const ref9 = useRef(null);\n  const ref10 = useRef(null);\n  const ref11 = useRef(null);\n  const ref12 = useRef(null);');

const renderT9T12 = `
        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 9: Dark Edge</h2>
            <button className="btn-download" onClick={() => downloadImage(ref9, \`resume-t9.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template9 ref={ref9} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 10: Y2K Scrapbook</h2>
            <button className="btn-download" onClick={() => downloadImage(ref10, \`resume-t10.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template10 ref={ref10} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 11: Geometric Blocks</h2>
            <button className="btn-download" onClick={() => downloadImage(ref11, \`resume-t11.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template11 ref={ref11} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 12: Fashion Magazine</h2>
            <button className="btn-download" onClick={() => downloadImage(ref12, \`resume-t12.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template12 ref={ref12} /></div>
          </div>
        </div>
      </div>
    </div>
`;

app = app.replace('      </div>\n    </div>\n  );\n}', renderT9T12 + '  );\n}');
app = app.replace('มีให้เลือก 8 รูปแบบ', 'มีให้เลือก 12 รูปแบบ');

fs.writeFileSync('src/App.jsx', app);
