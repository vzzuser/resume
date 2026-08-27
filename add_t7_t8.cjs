const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css += `
/* =========================================
   T7: CANVA INFOGRAPHIC (Skills with Progress Bars)
   ========================================= */
.t7-container { padding: 40px 45px; display: flex; flex-direction: column; gap: 15px;}
.t7-header { text-align: center; margin-bottom: 10px; }
.t7-img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid var(--accent-green); margin-bottom: 10px; }
.t7-name { font-size: 36px; font-weight: 700; color: var(--primary-green); margin-bottom: 2px; }
.t7-job { font-size: 16px; font-weight: 600; color: var(--text-light); text-transform: uppercase; letter-spacing: 2px; }
.t7-contact-bar {
  display: flex; justify-content: center; gap: 20px; font-size: 12.5px;
  border-top: 1px solid var(--divider); border-bottom: 1px solid var(--divider);
  padding: 10px 0; margin-bottom: 15px; color: var(--text-dark);
}
.t7-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }
.t7-section-title { font-size: 16px; font-weight: 700; color: var(--primary-green); margin-bottom: 12px; display: flex; align-items: center; gap: 8px; }
.t7-skill-row { margin-bottom: 10px; }
.t7-skill-name { font-size: 12.5px; font-weight: 600; margin-bottom: 4px; display: flex; justify-content: space-between; }
.t7-progress-bg { background: #e5e7eb; height: 6px; border-radius: 3px; width: 100%; overflow: hidden; }
.t7-progress-fill { background: var(--accent-green); height: 100%; border-radius: 3px; }
.t7-item-header { display: flex; justify-content: space-between; align-items: baseline; }
.t7-item-date { font-size: 12px; color: var(--accent-green); font-weight: 600; }
.t7-badge { display: inline-block; padding: 3px 8px; background: var(--bg-color); border: 1px solid var(--divider); border-radius: 12px; font-size: 11px; margin-right: 5px; margin-bottom: 5px;}

/* =========================================
   T8: CANVA CREATIVE BLOCK (Magazine Style)
   ========================================= */
.t8-container { height: 100%; position: relative; display: flex; flex-direction: column;}
.t8-top-block { background: var(--primary-green); height: 180px; position: absolute; top: 0; left: 0; right: 0; z-index: 1;}
.t8-content { position: relative; z-index: 2; padding: 40px 45px; display: flex; flex-direction: column; gap: 20px; height: 100%;}
.t8-header { display: flex; gap: 30px; align-items: flex-end; margin-bottom: 20px;}
.t8-img { width: 140px; height: 140px; border-radius: 12px; border: 4px solid white; object-fit: cover; box-shadow: 0 4px 10px rgba(0,0,0,0.1); background: white;}
.t8-header-text { padding-bottom: 10px; color: white; }
.t8-name { font-size: 38px; font-weight: 700; margin-bottom: 4px; line-height: 1; }
.t8-job { font-size: 16px; font-weight: 500; color: #a7f3d0; text-transform: uppercase; }
.t8-contact-card { background: white; border-radius: 8px; padding: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); display: flex; justify-content: space-between; font-size: 12.5px; border: 1px solid var(--divider); margin-bottom: 5px;}
.t8-grid { display: grid; grid-template-columns: 2fr 1.2fr; gap: 30px; }
.t8-section-title { font-size: 16px; font-weight: 700; color: var(--primary-green); margin-bottom: 15px; border-bottom: 2px solid var(--accent-green); padding-bottom: 4px; display: inline-block; }
.t8-item-header { display: flex; justify-content: space-between; align-items: baseline; }
.t8-item-date { font-size: 12px; color: var(--text-light); background: var(--bg-color); padding: 2px 6px; border-radius: 4px; }
`;

fs.writeFileSync('src/index.css', css);
