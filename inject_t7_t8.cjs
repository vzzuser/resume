const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');

const t7t8 = `
const Template7 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t7-container">
      <div className="t7-header">
        <img src="/profile.jpg" alt="Profile" className="t7-img" />
        <div className="t7-name">{resumeData.name}</div>
        <div className="t7-job">{resumeData.jobTitle}</div>
      </div>
      <div className="t7-contact-bar">
        <div className="t4-contact-item"><Phone size={14} /> {resumeData.contact.phone}</div>
        <div className="t4-contact-item"><Mail size={14} /> {resumeData.contact.email}</div>
        <div className="t4-contact-item"><MapPin size={14} /> {resumeData.contact.address}</div>
      </div>

      <div className="t7-grid">
        <div>
          <div className="t7-section-title"><User size={18} /> ประวัติส่วนตัว</div>
          <div className="profile-text mb-2">{resumeData.profile}</div>

          <div className="t7-section-title" style={{marginTop:'20px'}}><Award size={18} /> ระดับทักษะ (Skills)</div>
          
          <div className="t7-skill-row">
            <div className="t7-skill-name"><span>กฎหมายความปลอดภัย (OSH)</span> <span>90%</span></div>
            <div className="t7-progress-bg"><div className="t7-progress-fill" style={{width: '90%'}}></div></div>
          </div>
          <div className="t7-skill-row">
            <div className="t7-skill-name"><span>การประเมินความเสี่ยง</span> <span>85%</span></div>
            <div className="t7-progress-bg"><div className="t7-progress-fill" style={{width: '85%'}}></div></div>
          </div>
          <div className="t7-skill-row">
            <div className="t7-skill-name"><span>ชี้บ่งอันตราย (Hazard ID)</span> <span>80%</span></div>
            <div className="t7-progress-bg"><div className="t7-progress-fill" style={{width: '80%'}}></div></div>
          </div>
          <div className="t7-skill-row">
            <div className="t7-skill-name"><span>การใช้ MS Office</span> <span>75%</span></div>
            <div className="t7-progress-bg"><div className="t7-progress-fill" style={{width: '75%'}}></div></div>
          </div>
          
          <div className="t7-section-title" style={{marginTop:'25px'}}><Star size={18} /> ทักษะด้านบุคคล</div>
          <div>
            {resumeData.skills.soft.map((s,i)=><span key={i} className="t7-badge">{s}</span>)}
          </div>
        </div>

        <div>
          <div className="t7-section-title"><Briefcase size={18} /> ประสบการณ์ทำงาน</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2" style={{borderLeft: '2px solid var(--divider)', paddingLeft: '15px', marginLeft: '5px'}}>
              <div className="t7-item-header">
                <span className="item-title">จป. วิชาชีพ</span>
                <span className="t7-item-date">{exp.year}</span>
              </div>
              <ul className="item-bullets" style={{marginTop: '4px'}}>
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}

          <div className="t7-section-title" style={{marginTop:'20px'}}><GraduationCap size={18} /> ประวัติการศึกษา</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2" style={{borderLeft: '2px solid var(--divider)', paddingLeft: '15px', marginLeft: '5px'}}>
              <div className="t7-item-header">
                <span className="item-title">{edu.degree}</span>
                <span className="t7-item-date">{edu.year}</span>
              </div>
              <div className="item-subtitle">{edu.school}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
));

const Template8 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t8-container">
      <div className="t8-top-block"></div>
      
      <div className="t8-content">
        <div className="t8-header">
          <img src="/profile.jpg" alt="Profile" className="t8-img" />
          <div className="t8-header-text">
            <div className="t8-name">{resumeData.name}</div>
            <div className="t8-job">{resumeData.jobTitle}</div>
          </div>
        </div>

        <div className="t8-contact-card">
          <div className="t4-contact-item"><Phone size={14} color="var(--primary-green)" /> {resumeData.contact.phone}</div>
          <div className="t4-contact-item"><Mail size={14} color="var(--primary-green)" /> {resumeData.contact.email}</div>
          <div className="t4-contact-item"><MapPin size={14} color="var(--primary-green)" /> {resumeData.contact.address}</div>
        </div>

        <div className="t8-grid">
          <div>
            <div className="t8-section-title"><User size={18} style={{marginRight:'5px'}} /> ประวัติส่วนตัว</div>
            <div className="profile-text mb-2">{resumeData.profile}</div>

            <div className="t8-section-title" style={{marginTop:'15px'}}><Briefcase size={18} style={{marginRight:'5px'}} /> ประสบการณ์ทำงาน</div>
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="mb-2">
                <div className="t8-item-header">
                  <span className="item-title">เจ้าหน้าที่ความปลอดภัย (จป.)</span>
                  <span className="t8-item-date">{exp.year}</span>
                </div>
                <ul className="item-bullets">
                  {exp.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          
          <div>
            <div className="t8-section-title"><GraduationCap size={18} style={{marginRight:'5px'}} /> การศึกษา</div>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="mb-2">
                <div className="item-title">{edu.degree}</div>
                <div className="t8-item-date" style={{display:'inline-block', marginBottom:'4px'}}>{edu.year}</div>
                <div className="item-subtitle" style={{color:'var(--text-light)', fontSize:'12px'}}>{edu.school}</div>
              </div>
            ))}

            <div className="t8-section-title" style={{marginTop:'15px'}}><Award size={18} style={{marginRight:'5px'}} /> ทักษะความสามารถ</div>
            <div className="item-title mb-2">Hard Skills</div>
            <ul className="item-bullets">
              <li>OSH Legislation</li>
              <li>Hazard Identification</li>
              <li>Risk Assessment</li>
            </ul>
            <div className="item-title mb-2" style={{marginTop:'10px'}}>Soft Skills</div>
            <ul className="item-bullets">
              {resumeData.skills.soft.map((s,i)=><li key={i}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
));

function App() {
`;

app = app.replace('function App() {', t7t8);

// Add refs
app = app.replace('const ref6 = useRef(null);', 'const ref6 = useRef(null);\n  const ref7 = useRef(null);\n  const ref8 = useRef(null);');

// Add T7 and T8 render
const renderT7T8 = `
        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 7: Canva (Infographic)</h2>
            <button className="btn-download" onClick={() => downloadImage(ref7, \`resume-t7.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template7 ref={ref7} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 8: Canva (Creative Block)</h2>
            <button className="btn-download" onClick={() => downloadImage(ref8, \`resume-t8.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template8 ref={ref8} /></div>
          </div>
        </div>
      </div>
    </div>
`;

app = app.replace('      </div>\n    </div>\n  );\n}', renderT7T8 + '  );\n}');
app = app.replace('มีให้เลือก 6 รูปแบบ', 'มีให้เลือก 8 รูปแบบ');

fs.writeFileSync('src/App.jsx', app);
