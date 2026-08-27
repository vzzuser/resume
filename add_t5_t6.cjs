const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css += `
/* =========================================
   T5: COMPACT TIMELINE (Clean White)
   ========================================= */
.t5-container { padding: 40px 50px; display: flex; flex-direction: column; gap: 20px;}
.t5-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid var(--primary-green); padding-bottom: 15px; }
.t5-img { width: 90px; height: 90px; border-radius: 8px; object-fit: cover; }
.t5-name { font-size: 34px; font-weight: 700; color: var(--primary-green); margin-bottom: 5px; }
.t5-job { font-size: 16px; font-weight: 600; color: var(--text-dark); margin-bottom: 8px; }
.t5-contact { font-size: 12.5px; line-height: 1.6; color: var(--text-light); }
.t5-section-title { color: var(--primary-green); margin-bottom: 12px; border-bottom: 1px dashed var(--divider); padding-bottom: 5px; }
.t5-timeline { border-left: 2px solid var(--secondary-green); padding-left: 20px; margin-left: 10px; }
.t5-timeline-item { position: relative; margin-bottom: 15px; }
.t5-timeline-item::before {
  content: ''; position: absolute; left: -26px; top: 2px;
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--accent-green); border: 2px solid white;
}
.t5-timeline-date { font-size: 12px; font-weight: 700; color: var(--secondary-green); margin-bottom: 2px; }

/* =========================================
   T6: TWO-COLUMN ALTERNATE (Left white, Right Dark)
   ========================================= */
.t6-container { display: flex; height: 100%; flex-direction: row-reverse; }
.t6-left { width: 33%; background-color: var(--primary-green); color: white; padding: 40px 25px; }
.t6-right { width: 67%; padding: 40px 35px; }
.t6-img { width: 130px; height: 130px; border-radius: 50%; border: 3px solid rgba(255,255,255,0.2); margin-bottom: 15px; object-fit: cover; }
.t6-name { font-size: 28px; font-weight: 700; line-height: 1.2; margin-bottom: 5px; color: var(--accent-green); }
.t6-job { font-size: 14px; text-transform: uppercase; margin-bottom: 25px; }
.t6-left-title { font-size: 14px; font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 5px; margin-bottom: 12px; text-transform: uppercase;}
.t6-contact-item { font-size: 12px; margin-bottom: 8px; }
.t6-bullets { padding-left: 15px; font-size: 12.5px; line-height: 1.5; }
.t6-bullets li { margin-bottom: 5px; }
.t6-section { margin-bottom: 25px; }
.t6-section-title { font-size: 18px; font-weight: 700; color: var(--primary-green); border-bottom: 2px solid var(--accent-green); padding-bottom: 4px; margin-bottom: 15px; display: inline-block;}
.t6-item-header { display: flex; justify-content: space-between; align-items: baseline; }
.t6-item-date { color: var(--text-light); font-weight: 600; font-size: 12.5px; }
`;

fs.writeFileSync('src/index.css', css);
