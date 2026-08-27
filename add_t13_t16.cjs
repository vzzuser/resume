const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// Fix T9 (Dark Mode to Dark Green)
css = css.replace(/#111827/g, 'var(--primary-green)');
css = css.replace(/#374151/g, 'var(--secondary-green)');

// Fix T11 (Navy/Orange to Green)
css = css.replace(/#1e3a8a/g, 'var(--primary-green)');
css = css.replace(/#ea580c/g, 'var(--accent-green)');
css = css.replace(/#fbbf24/g, 'var(--secondary-green)');

css += `
/* =========================================
   T13: VERTICAL TEXT SIDEBAR
   ========================================= */
.t13-container { display: flex; height: 100%; }
.t13-sidebar { width: 35%; background: var(--bg-color); border-right: 3px solid var(--accent-green); position: relative; display: flex; padding: 40px 0;}
.t13-sidebar-vertical { 
  writing-mode: vertical-rl; text-orientation: mixed; transform: rotate(180deg);
  font-size: 60px; font-weight: 800; color: rgba(6, 78, 59, 0.05); /* primary-green ghost */
  letter-spacing: 5px; text-transform: uppercase; margin-right: 20px;
}
.t13-sidebar-content { flex: 1; padding-right: 25px; text-align: right; }
.t13-img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 4px solid var(--white); box-shadow: 0 4px 6px rgba(0,0,0,0.1); margin-bottom: 20px;}
.t13-section-title { font-size: 14px; font-weight: 800; color: var(--primary-green); margin-bottom: 15px; border-bottom: 2px solid var(--accent-green); padding-bottom: 5px; display: inline-block; }
.t13-contact-item { font-size: 11px; margin-bottom: 10px; display: flex; justify-content: flex-end; align-items: center; gap: 8px;}
.t13-main { width: 65%; padding: 40px 35px; background: white;}
.t13-name { font-size: 32px; font-weight: 800; color: var(--primary-green); line-height: 1.1; margin-bottom: 5px;}
.t13-job { font-size: 16px; font-weight: 700; color: var(--accent-green); text-transform: uppercase; margin-bottom: 30px;}
.t13-item-header { display: flex; justify-content: space-between; align-items: baseline; }
.t13-item-date { font-size: 12px; color: var(--text-light); }

/* =========================================
   T14: SIGNATURE ACCENT
   ========================================= */
.t14-container { padding: 40px 45px; height: 100%; display: flex; flex-direction: column;}
.t14-header { display: flex; gap: 30px; align-items: flex-start; margin-bottom: 30px;}
.t14-title-box { flex: 1; position: relative; }
.t14-name { font-size: 36px; font-weight: 800; color: var(--primary-green); text-transform: uppercase; line-height: 1.2; margin-bottom: 5px;}
.t14-job { font-size: 16px; font-weight: 600; color: var(--text-light); letter-spacing: 2px;}
.t14-signature { 
  font-family: 'Kalam', cursive; font-size: 42px; color: var(--accent-green); 
  position: absolute; right: 20px; bottom: -30px; transform: rotate(-5deg); opacity: 0.6;
}
.t14-img-box { position: relative; }
.t14-img { width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 3px solid white; box-shadow: 0 5px 15px rgba(0,0,0,0.1); position: relative; z-index: 2;}
.t14-img-bg { position: absolute; width: 120px; height: 120px; border-radius: 50%; background: var(--secondary-green); top: 10px; right: -10px; z-index: 1;}
.t14-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.t14-section-title { font-size: 16px; font-weight: 800; color: var(--primary-green); margin-bottom: 15px; display: flex; align-items: center; gap: 10px; }
.t14-contact-item { font-size: 12.5px; margin-bottom: 8px; display: flex; align-items: center; gap: 10px; }
.t14-item-header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px dashed var(--divider); padding-bottom: 4px; margin-bottom: 5px;}
.t14-item-date { font-size: 12px; color: var(--accent-green); font-weight: 600;}

/* =========================================
   T15: DARK GREEN SIDEBAR TIMELINE
   ========================================= */
.t15-container { display: flex; height: 100%; }
.t15-left { width: 35%; background: var(--primary-green); color: white; padding: 40px 25px; }
.t15-right { width: 65%; padding: 40px 35px; background: #fafafa; }
.t15-img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 2px solid var(--accent-green); margin: 0 auto 15px; display: block;}
.t15-left-name { font-size: 20px; font-weight: 800; text-align: center; margin-bottom: 5px; text-transform: uppercase;}
.t15-left-job { font-size: 11px; text-align: center; color: var(--accent-green); margin-bottom: 25px; letter-spacing: 1px;}
.t15-left-title { font-size: 14px; font-weight: 800; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 5px; margin-bottom: 15px; }
.t15-contact-item { font-size: 11px; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
.t15-skill-row { margin-bottom: 10px; }
.t15-skill-name { font-size: 11px; margin-bottom: 4px; }
.t15-dots { display: flex; gap: 4px; }
.t15-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.2); }
.t15-dot.filled { background: var(--accent-green); }
.t15-section-title { font-size: 18px; font-weight: 800; color: var(--primary-green); margin-bottom: 20px; display: flex; align-items: center; gap: 10px;}
.t15-timeline { border-left: 2px solid var(--divider); padding-left: 20px; margin-left: 5px;}
.t15-timeline-item { position: relative; margin-bottom: 20px; }
.t15-timeline-item::before { content: ''; position: absolute; left: -26px; top: 0; width: 10px; height: 10px; border-radius: 50%; background: var(--white); border: 2px solid var(--accent-green); }
.t15-item-title { font-size: 14px; font-weight: 700; color: var(--primary-green); margin-bottom: 2px; }
.t15-item-date { font-size: 12px; color: var(--text-light); font-weight: 600; margin-bottom: 5px;}

/* =========================================
   T16: CURVED HEADER
   ========================================= */
.t16-container { height: 100%; display: flex; flex-direction: column; background: white;}
.t16-header-bg { background: var(--bg-color); padding: 40px 45px 60px; position: relative; text-align: center; border-bottom-left-radius: 50% 20px; border-bottom-right-radius: 50% 20px; margin-bottom: 40px; }
.t16-img { width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.1); position: absolute; bottom: -60px; left: 50%; transform: translateX(-50%);}
.t16-name { font-size: 38px; font-weight: 800; color: var(--primary-green); margin-bottom: 5px; }
.t16-job { font-size: 16px; font-weight: 700; color: var(--accent-green); text-transform: uppercase; letter-spacing: 2px;}
.t16-contact-bar { display: flex; justify-content: center; gap: 20px; font-size: 12px; margin-top: 15px; color: var(--text-light);}
.t16-contact-item { display: flex; align-items: center; gap: 6px; }
.t16-body { padding: 40px 45px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.t16-section-title { font-size: 16px; font-weight: 800; color: var(--primary-green); background: var(--bg-color); padding: 5px 15px; border-radius: 20px; display: inline-flex; align-items: center; gap: 8px; margin-bottom: 15px;}
.t16-item-header { display: flex; justify-content: space-between; align-items: baseline; }
.t16-item-date { font-size: 12px; color: var(--accent-green); font-weight: 600;}
`;

fs.writeFileSync('src/index.css', css);
