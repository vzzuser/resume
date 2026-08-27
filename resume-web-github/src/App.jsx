import React, { useRef } from 'react';
import { toPng } from 'html-to-image';
import { Download, Phone, Mail, MapPin, Briefcase, GraduationCap, User, Star, Award, CheckCircle, Target, ChevronRight, Contact, AlignLeft } from 'lucide-react';
import { resumeData } from './data';
import './index.css';

const Template1 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t1-container">
      
      <div className="t1-header">
        <div className="t1-header-left">
          <img src="/profile.jpg" alt="Profile" className="t1-img" />
          <div>
            <div className="t1-name">{resumeData.name}</div>
            <div className="t1-job">{resumeData.jobTitle}</div>
          </div>
        </div>
        <div className="t1-contact">
          <div className="t1-contact-item"><Phone size={14} color="var(--accent-green)" /> {resumeData.contact.phone}</div>
          <div className="t1-contact-item"><Mail size={14} color="var(--accent-green)" /> {resumeData.contact.email}</div>
          <div className="t1-contact-item"><MapPin size={14} color="var(--accent-green)" /> {resumeData.contact.address}</div>
        </div>
      </div>

      <div>
        <div className="section-title t1-section-title"><User size={18} /> ประวัติส่วนตัว</div>
        <div className="profile-text">{resumeData.profile}</div>
      </div>

      <div>
        <div className="section-title t1-section-title"><Briefcase size={18} /> ประสบการณ์การทำงาน</div>
        {resumeData.experience.map((exp, i) => (
          <div key={i} className="mb-2">
            <div className="t1-item-header">
              <span className="item-title">เจ้าหน้าที่ความปลอดภัย (Safety Officer)</span>
              <span className="item-date">{exp.year}</span>
            </div>
            <ul className="item-bullets">
              {exp.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div>
        <div className="section-title t1-section-title"><GraduationCap size={18} /> ประวัติการศึกษา</div>
        {resumeData.education.map((edu, i) => (
          <div key={i} className="mb-2">
            <div className="t1-item-header">
              <span className="item-title">{edu.degree}</span>
              <span className="item-date">{edu.year}</span>
            </div>
            <div className="item-subtitle">{edu.school}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="section-title t1-section-title"><Star size={18} /> ทักษะความสามารถ</div>
        <div className="t1-grid">
          <div>
            <div className="item-subtitle mb-2" style={{color:'var(--secondary-green)'}}>ทักษะวิชาชีพ</div>
            <ul className="item-bullets">
              {resumeData.skills.technical.map((s, i) => <li key={i}>{s}</li>)}
              <li>ตรวจประเมินความปลอดภัย & MS Office</li>
            </ul>
          </div>
          <div>
            <div className="item-subtitle mb-2" style={{color:'var(--secondary-green)'}}>ทักษะด้านบุคคล</div>
            <ul className="item-bullets">
              {resumeData.skills.soft.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>

    </div>
  </div>
));

const Template2 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t2-container">
      
      <div className="t2-left">
        <div className="t2-img-container">
          <img src="/profile.jpg" alt="Profile" className="t2-img" />
        </div>
        
        <div className="t2-left-title"><Contact size={16} /> ข้อมูลติดต่อ</div>
        <div className="t2-contact-item"><Phone size={14} /> {resumeData.contact.phone}</div>
        <div className="t2-contact-item"><Mail size={14} /> <span style={{wordBreak:'break-all'}}>{resumeData.contact.email}</span></div>
        <div className="t2-contact-item"><MapPin size={14} /> {resumeData.contact.address}</div>

        <div className="t2-left-title" style={{marginTop:'30px'}}><Target size={16} /> ทักษะวิชาชีพ</div>
        <div className="t2-skill-badge">กฎหมายความปลอดภัย</div>
        <div className="t2-skill-badge">การชี้บ่งอันตราย</div>
        <div className="t2-skill-badge">ประเมินความเสี่ยง</div>
        <div className="t2-skill-badge">ตรวจสอบความปลอดภัย</div>
        <div className="t2-skill-badge">MS Office</div>

        <div className="t2-left-title" style={{marginTop:'30px'}}><Star size={16} /> ทักษะด้านบุคคล</div>
        {resumeData.skills.soft.map((s, i) => (
          <div key={i} className="t2-skill-badge">{s}</div>
        ))}
      </div>

      <div className="t2-right">
        <div className="t2-name">{resumeData.name}</div>
        <div className="t2-job">{resumeData.jobTitle}</div>

        <div className="section-title t2-right-title"><User size={18} /> ประวัติส่วนตัว</div>
        <div className="profile-text">{resumeData.profile}</div>

        <div className="section-title t2-right-title" style={{marginTop:'25px'}}><Briefcase size={18} /> ประสบการณ์ทำงาน</div>
        {resumeData.experience.map((exp, i) => (
          <div key={i} className="mb-2">
            <div className="t2-item-header">
              <span className="item-title">เจ้าหน้าที่ความปลอดภัย</span>
              <span className="item-date t2-item-date">{exp.year}</span>
            </div>
            <ul className="item-bullets">
              {exp.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}

        <div className="section-title t2-right-title" style={{marginTop:'25px'}}><GraduationCap size={18} /> ประวัติการศึกษา</div>
        {resumeData.education.map((edu, i) => (
          <div key={i} className="mb-2">
            <div className="t2-item-header">
              <span className="item-title">{edu.degree}</span>
              <span className="item-date t2-item-date">{edu.year}</span>
            </div>
            <div className="item-subtitle">{edu.school}</div>
          </div>
        ))}
      </div>

    </div>
  </div>
));

const Template3 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t3-container">
      
      <div className="t3-header">
        <img src="/profile.jpg" alt="Profile" className="t3-img" />
        <div>
          <div className="t3-name">{resumeData.name}</div>
          <div className="t3-job">{resumeData.jobTitle}</div>
          <div className="t3-contact-row">
            <div className="t3-contact-item"><Phone size={14} /> {resumeData.contact.phone}</div>
            <div className="t3-contact-item"><Mail size={14} /> {resumeData.contact.email}</div>
            <div className="t3-contact-item"><MapPin size={14} /> {resumeData.contact.address}</div>
          </div>
        </div>
      </div>

      <div className="t3-body">
        <div className="t3-main">
          <div className="section-title t3-section-title"><User size={18} /> ประวัติส่วนตัว</div>
          <div className="profile-text">{resumeData.profile}</div>

          <div className="section-title t3-section-title" style={{marginTop:'25px'}}><Briefcase size={18} /> ประสบการณ์ทำงาน</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <div className="t3-item-header">
                <span className="item-title">เจ้าหน้าที่ความปลอดภัย</span>
                <span className="item-date t3-item-date">{exp.year}</span>
              </div>
              <ul className="item-bullets">
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="t3-sidebar">
          <div className="section-title t3-section-title"><GraduationCap size={18} /> การศึกษา</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="item-title">{edu.degree}</div>
              <div className="item-subtitle">{edu.school}</div>
              <div className="item-date t3-item-date">{edu.year}</div>
            </div>
          ))}

          <div className="section-title t3-section-title" style={{marginTop:'25px'}}><Star size={18} /> ทักษะต่างๆ</div>
          <ul className="item-bullets" style={{paddingLeft:'15px'}}>
            <li>กฎหมายความปลอดภัย</li>
            <li>ประเมินความเสี่ยง</li>
            <li>ชี้บ่งอันตราย</li>
            <li>ตรวจสอบความปลอดภัย</li>
            {resumeData.skills.soft.map((s,i)=><li key={i}>{s}</li>)}
          </ul>
        </div>
      </div>

    </div>
  </div>
));

const Template4 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t4-container">
      
      <div className="t4-header">
        <div>
          <div className="t4-name">{resumeData.name}</div>
          <div className="t4-job">{resumeData.jobTitle}</div>
        </div>
        <img src="/profile.jpg" alt="Profile" className="t4-img" />
      </div>

      <div className="t4-contact-bar">
        <div className="t4-contact-item"><Phone size={14} /> {resumeData.contact.phone}</div>
        <div className="t4-contact-item"><Mail size={14} /> {resumeData.contact.email}</div>
        <div className="t4-contact-item"><MapPin size={14} /> {resumeData.contact.address}</div>
      </div>

      <div className="section-title t4-section-title"><User size={18} /> บทสรุปประวัติส่วนตัว</div>
      <div className="profile-text">{resumeData.profile}</div>

      <div className="t4-grid">
        <div>
          <div className="section-title t4-section-title"><Briefcase size={18} /> ประสบการณ์</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <div className="t4-item-header">
                <span className="item-title">เจ้าหน้าที่ จป. วิชาชีพ</span>
                <span className="item-date t4-item-date">{exp.year}</span>
              </div>
              <ul className="item-bullets">
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        
        <div>
          <div className="section-title t4-section-title"><GraduationCap size={18} /> การศึกษา</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="t4-item-header">
                <span className="item-title">{edu.degree}</span>
                <span className="item-date t4-item-date">{edu.year}</span>
              </div>
              <div className="item-subtitle">{edu.school}</div>
            </div>
          ))}

          <div className="section-title t4-section-title" style={{marginTop:'25px'}}><Award size={18} /> ทักษะความสามารถ</div>
          <ul className="item-bullets">
            <li>กฎหมาย OSH & ประเมินความเสี่ยง</li>
            <li>ชี้บ่งอันตรายและการตรวจสอบ</li>
            <li>{resumeData.skills.soft.join(' / ')}</li>
          </ul>
        </div>
      </div>

    </div>
  </div>
));

const Template5 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t5-container">
      <div className="t5-header">
        <div className="t5-header-content">
          <h1 className="t5-name">{resumeData.name}</h1>
          <div className="t5-job">{resumeData.jobTitle}</div>
          <div className="t5-contact">
            {resumeData.contact.phone} &bull; {resumeData.contact.email} <br/> {resumeData.contact.address}
          </div>
        </div>
        <img src="/profile.jpg" alt="Profile" className="t5-img" />
      </div>

      <div className="t5-section">
        <div className="t5-section-title"><AlignLeft size={16} /> ข้อมูลส่วนตัว</div>
        <div className="profile-text">{resumeData.profile}</div>
      </div>

      <div className="t5-section">
        <div className="t5-section-title"><Briefcase size={16} /> ประวัติการทำงาน</div>
        <div className="t5-timeline">
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="t5-timeline-item">
              <div className="t5-timeline-date">{exp.year}</div>
              <div className="t5-timeline-content">
                <div className="item-title">เจ้าหน้าที่ความปลอดภัยในการทำงาน (จป. วิชาชีพ)</div>
                <ul className="item-bullets" style={{marginTop:'4px'}}>
                  {exp.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="t5-section">
        <div className="t5-section-title"><GraduationCap size={16} /> ประวัติการศึกษา & ทักษะ</div>
        <div className="t1-grid">
          <div>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="mb-2">
                <div className="item-title">{edu.degree}</div>
                <div className="item-subtitle" style={{color:'var(--text-light)'}}>{edu.school} | {edu.year}</div>
              </div>
            ))}
          </div>
          <div>
            <div className="item-title mb-2">ทักษะที่โดดเด่น</div>
            <ul className="item-bullets">
              <li>กฎหมายความปลอดภัย, ชี้บ่งอันตราย, ประเมินความเสี่ยง</li>
              <li>การตรวจสอบความปลอดภัยในโรงงาน</li>
              <li>{resumeData.skills.soft.join(', ')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
));

const Template6 = React.forwardRef((props, ref) => (
  <div className="resume-a4" ref={ref}>
    <div className="t6-container">
      <div className="t6-left">
        <img src="/profile.jpg" alt="Profile" className="t6-img" />
        <div className="t6-name">{resumeData.name}</div>
        <div className="t6-job">{resumeData.jobTitle}</div>
        
        <div className="t6-left-title" style={{marginTop:'25px'}}>ข้อมูลติดต่อ</div>
        <div className="t6-contact-item">{resumeData.contact.phone}</div>
        <div className="t6-contact-item" style={{wordBreak:'break-all'}}>{resumeData.contact.email}</div>
        <div className="t6-contact-item">{resumeData.contact.address}</div>

        <div className="t6-left-title" style={{marginTop:'25px'}}>ทักษะความสามารถ</div>
        <ul className="t6-bullets">
          <li>กฎหมาย OSH</li>
          <li>ประเมินความเสี่ยง</li>
          <li>ชี้บ่งอันตราย</li>
          <li>ความปลอดภัยอุตสาหกรรม</li>
          {resumeData.skills.soft.map((s,i)=><li key={i}>{s}</li>)}
        </ul>
      </div>

      <div className="t6-right">
        <div className="t6-section">
          <div className="t6-section-title">บทสรุปประวัติส่วนตัว</div>
          <div className="profile-text">{resumeData.profile}</div>
        </div>

        <div className="t6-section">
          <div className="t6-section-title">ประสบการณ์ทำงาน</div>
          {resumeData.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <div className="t6-item-header">
                <span className="item-title">เจ้าหน้าที่ จป. วิชาชีพ</span>
                <span className="t6-item-date">{exp.year}</span>
              </div>
              <ul className="item-bullets">
                {exp.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="t6-section">
          <div className="t6-section-title">ประวัติการศึกษา</div>
          {resumeData.education.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="t6-item-header">
                <span className="item-title">{edu.degree}</span>
                <span className="t6-item-date">{edu.year}</span>
              </div>
              <div className="item-subtitle">{edu.school}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
));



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



  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const ref4 = useRef(null);
  const ref5 = useRef(null);
  const ref6 = useRef(null);
  const ref7 = useRef(null);
  const ref8 = useRef(null);
  const ref9 = useRef(null);
  const ref10 = useRef(null);
  const ref11 = useRef(null);
  const ref12 = useRef(null);
  const ref13 = useRef(null);
  const ref14 = useRef(null);
  const ref15 = useRef(null);
  const ref16 = useRef(null);

  const downloadImage = (ref, filename) => {
    if (ref.current === null) return;
    toPng(ref.current, { quality: 1, pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = filename;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => console.error('Error downloading image', err));
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Professional Resume Builder (ภาษาไทย)</h1>
        <p>มีให้เลือก 16 รูปแบบ ใช้งานง่าย พร้อมดาวน์โหลดไปสมัครงานได้ทันที</p>
      </div>

      <div className="resume-grid">
        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 1: แบบทางการ (คลาสสิก)</h2>
            <button className="btn-download" onClick={() => downloadImage(ref1, `resume-t1.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template1 ref={ref1} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 2: โมเดิร์น 2 คอลัมน์ (ซ้าย)</h2>
            <button className="btn-download" onClick={() => downloadImage(ref2, `resume-t2.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template2 ref={ref2} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 3: โมเดิร์น แถบสีด้านบน</h2>
            <button className="btn-download" onClick={() => downloadImage(ref3, `resume-t3.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template3 ref={ref3} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 4: มินิมอล โทนน้ำทะเล</h2>
            <button className="btn-download" onClick={() => downloadImage(ref4, `resume-t4.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template4 ref={ref4} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 5: แบบ Timeline สุดคลีน</h2>
            <button className="btn-download" onClick={() => downloadImage(ref5, `resume-t5.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template5 ref={ref5} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 6: โมเดิร์น (สลับด้าน)</h2>
            <button className="btn-download" onClick={() => downloadImage(ref6, `resume-t6.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template6 ref={ref6} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 7: Canva (Infographic)</h2>
            <button className="btn-download" onClick={() => downloadImage(ref7, `resume-t7.png`)}>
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
            <button className="btn-download" onClick={() => downloadImage(ref8, `resume-t8.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template8 ref={ref8} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 9: Dark Edge</h2>
            <button className="btn-download" onClick={() => downloadImage(ref9, `resume-t9.png`)}>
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
            <button className="btn-download" onClick={() => downloadImage(ref10, `resume-t10.png`)}>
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
            <button className="btn-download" onClick={() => downloadImage(ref11, `resume-t11.png`)}>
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
            <button className="btn-download" onClick={() => downloadImage(ref12, `resume-t12.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template12 ref={ref12} /></div>
          </div>
        </div>

        <div className="resume-wrapper">
          <div className="resume-actions">
            <h2 className="resume-title">Template 13: Vertical Text Sidebar</h2>
            <button className="btn-download" onClick={() => downloadImage(ref13, `resume-t13.png`)}>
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
            <button className="btn-download" onClick={() => downloadImage(ref14, `resume-t14.png`)}>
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
            <button className="btn-download" onClick={() => downloadImage(ref15, `resume-t15.png`)}>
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
            <button className="btn-download" onClick={() => downloadImage(ref16, `resume-t16.png`)}>
              <Download size={16} /> ดาวน์โหลด
            </button>
          </div>
          <div className="resume-preview-box">
            <div className="resume-scale-wrapper"><Template16 ref={ref16} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
