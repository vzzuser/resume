const fs = require('fs');
let app = fs.readFileSync('src/App.jsx', 'utf8');

const t13t16 = `
const Template13 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t13-container">
      <div className="t13-sidebar">
        <div className="t13-sidebar-vertical">RESUME</div>
        <div className="t13-sidebar-content">
          <img src="/profile.jpg" alt="Profile" className="t13-img" />
          <div className="t13-section-title">ข้อมูลติดต่อ</div>
          <div className="t13-contact-item">{resumeData.contact.phone} <Phone size={12} /></div>
          <div className="t13-contact-item">{resumeData.contact.email} <Mail size={12} /></div>
          <div className="t13-contact-item">{resumeData.contact.address} <MapPin size={12} /></div>

          <div className="t13-section-title" style={{marginTop:'30px'}}>ทักษะความสามารถ</div>
          <div style={{fontSize:'12px', lineHeight:'1.8'}}>
            กฎหมาย OSH <br/> ชี้บ่งอันตราย <br/> ประเมินความเสี่ยง <br/> ความปลอดภัยอุตสาหกรรม
          </div>
        </div>
      </div>
      <div className="t13-main">
        <div className="t13-name">{resumeData.name}</div>
        <div className="t13-job">{resumeData.jobTitle}</div>

        <div className="t13-section-title" style={{border:0, padding:0}}>ประวัติส่วนตัว</div>
        <div className="profile-text mb-2">{resumeData.profile}</div>

        <div className="t13-section-title" style={{border:0, padding:0, marginTop:'20px'}}>ประสบการณ์ทำงาน</div>
        {resumeData.experience.map((exp, i) => (
          <div key={i} className="mb-2">
            <div className="t13-item-header">
              <span className="item-title">เจ้าหน้าที่ จป. วิชาชีพ</span>
              <span className="t13-item-date">{exp.year}</span>
            </div>
            <ul className="item-bullets">
              {exp.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}

        <div className="t13-section-title" style={{border:0, padding:0, marginTop:'20px'}}>ประวัติการศึกษา</div>
        {resumeData.education.map((edu, i) => (
          <div key={i} className="mb-2">
            <div className="t13-item-header">
              <span className="item-title">{edu.degree}</span>
              <span className="t13-item-date">{edu.year}</span>
            </div>
            <div className="item-subtitle">{edu.school}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
));

const Template14 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t14-container">
      <div className="t14-header">
        <div className="t14-title-box">
          <div className="t14-name">{resumeData.name}</div>
          <div className="t14-job">{resumeData.jobTitle}</div>
          <div className="t14-signature">{resumeData.nameEn}</div>
        </div>
        <div className="t14-img-box">
          <img src="/profile.jpg" alt="Profile" className="t14-img" />
          <div className="t14-img-bg"></div>
        </div>
      </div>

      <div className="profile-text" style={{marginBottom:'30px', borderLeft:'3px solid var(--accent-green)', paddingLeft:'15px'}}>{resumeData.profile}</div>

      <div className="t14-grid">
        <div>
          <div className="t14-section-title"><Briefcase size={18} /> ประสบการณ์ทำงาน</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <div className="t14-item-header">
                <span className="item-title">จป. วิชาชีพ</span>
                <span className="t14-item-date">{exp.year}</span>
              </div>
              <ul className="item-bullets" style={{marginTop:'5px'}}>
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <div className="t14-section-title"><Contact size={18} /> ข้อมูลติดต่อ</div>
          <div className="t14-contact-item"><Phone size={14} color="var(--accent-green)" /> {resumeData.contact.phone}</div>
          <div className="t14-contact-item"><Mail size={14} color="var(--accent-green)" /> {resumeData.contact.email}</div>
          <div className="t14-contact-item"><MapPin size={14} color="var(--accent-green)" /> {resumeData.contact.address}</div>

          <div className="t14-section-title" style={{marginTop:'25px'}}><GraduationCap size={18} /> ประวัติการศึกษา</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="t14-item-header">
                <span className="item-title">{edu.degree}</span>
                <span className="t14-item-date">{edu.year}</span>
              </div>
              <div className="item-subtitle">{edu.school}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
));

const Template15 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t15-container">
      <div className="t15-left">
        <img src="/profile.jpg" alt="Profile" className="t15-img" />
        <div className="t15-left-name">{resumeData.name}</div>
        <div className="t15-left-job">{resumeData.jobTitle}</div>

        <div className="t15-left-title">ติดต่อ</div>
        <div className="t15-contact-item"><Phone size={12} /> {resumeData.contact.phone}</div>
        <div className="t15-contact-item"><Mail size={12} /> <span style={{wordBreak:'break-all'}}>{resumeData.contact.email}</span></div>
        <div className="t15-contact-item"><MapPin size={12} /> {resumeData.contact.address}</div>

        <div className="t15-left-title" style={{marginTop:'30px'}}>ทักษะวิชาชีพ</div>
        <div className="t15-skill-row">
          <div className="t15-skill-name">กฎหมาย OSH</div>
          <div className="t15-dots"><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot filled"></div></div>
        </div>
        <div className="t15-skill-row">
          <div className="t15-skill-name">ประเมินความเสี่ยง</div>
          <div className="t15-dots"><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot"></div></div>
        </div>
        <div className="t15-skill-row">
          <div className="t15-skill-name">ชี้บ่งอันตราย</div>
          <div className="t15-dots"><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot filled"></div><div className="t15-dot"></div></div>
        </div>
      </div>
      <div className="t15-right">
        <div className="t15-section-title"><User size={20} /> ประวัติส่วนตัว</div>
        <div className="profile-text mb-2">{resumeData.profile}</div>

        <div className="t15-section-title" style={{marginTop:'25px'}}><Briefcase size={20} /> ประสบการณ์ทำงาน</div>
        <div className="t15-timeline">
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="t15-timeline-item">
              <div className="t15-item-title">เจ้าหน้าที่ จป. วิชาชีพ</div>
              <div className="t15-item-date">{exp.year}</div>
              <ul className="item-bullets">
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="t15-section-title" style={{marginTop:'25px'}}><GraduationCap size={20} /> ประวัติการศึกษา</div>
        <div className="t15-timeline">
          {resumeData.education.map((edu, i) => (
            <div key={i} className="t15-timeline-item">
              <div className="t15-item-title">{edu.degree}</div>
              <div className="t15-item-date">{edu.school} ({edu.year})</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
));

const Template16 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t16-container">
      <div className="t16-header-bg">
        <div className="t16-name">{resumeData.name}</div>
        <div className="t16-job">{resumeData.jobTitle}</div>
        <div className="t16-contact-bar">
          <div className="t16-contact-item"><Phone size={14} /> {resumeData.contact.phone}</div>
          <div className="t16-contact-item"><Mail size={14} /> {resumeData.contact.email}</div>
        </div>
        <img src="/profile.jpg" alt="Profile" className="t16-img" />
      </div>

      <div className="t16-body">
        <div>
          <div className="t16-section-title"><User size={16} /> ประวัติส่วนตัว</div>
          <div className="profile-text mb-2">{resumeData.profile}</div>
          
          <div className="t16-section-title" style={{marginTop:'20px'}}><Star size={16} /> ทักษะความสามารถ</div>
          <ul className="item-bullets">
            <li>กฎหมาย OSH และ ชี้บ่งอันตราย</li>
            <li>การประเมินความเสี่ยงโรงงานอุตสาหกรรม</li>
            <li>{resumeData.skills.soft.join(', ')}</li>
          </ul>
        </div>
        <div>
          <div className="t16-section-title"><Briefcase size={16} /> ประสบการณ์</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <div className="t16-item-header">
                <span className="item-title">จป. วิชาชีพ</span>
                <span className="t16-item-date">{exp.year}</span>
              </div>
              <ul className="item-bullets" style={{marginTop:'5px'}}>
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}

          <div className="t16-section-title" style={{marginTop:'20px'}}><GraduationCap size={16} /> การศึกษา</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="t16-item-header">
                <span className="item-title">{edu.degree}</span>
                <span className="t16-item-date">{edu.year}</span>
              </div>
              <div className="item-subtitle">{edu.school}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
));

function App() {
`;

app = app.replace('function App() {', t13t16);

app = app.replace('const ref12 = useRef(null);', 'const ref12 = useRef(null);\n  const ref13 = useRef(null);\n  const ref14 = useRef(null);\n  const ref15 = useRef(null);\n  const ref16 = useRef(null);');

const renderT13T16 = `
        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 13: Vertical Text Sidebar</h2>
            <button className="btn-download" onClick={() => downloadImage(ref13, \`resume-t13.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template13 ref={ref13} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 14: Signature Accent</h2>
            <button className="btn-download" onClick={() => downloadImage(ref14, \`resume-t14.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template14 ref={ref14} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 15: Dark Green Timeline</h2>
            <button className="btn-download" onClick={() => downloadImage(ref15, \`resume-t15.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template15 ref={ref15} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 16: Curved Header</h2>
            <button className="btn-download" onClick={() => downloadImage(ref16, \`resume-t16.png\`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template16 ref={ref16} /></div>
          </div>
        </div>
      </div>
    </div>
`;

app = app.replace('      </div>\n    </div>\n  );\n}', renderT13T16 + '  );\n}');
app = app.replace('มีให้เลือก 12 รูปแบบ', 'มีให้เลือก 16 รูปแบบ');

fs.writeFileSync('src/App.jsx', app);
