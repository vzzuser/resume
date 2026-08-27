const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css += `
/* =========================================
   T9: DARK EDGE (Black top, torn paper transition)
   ========================================= */
.t9-container { height: 100%; display: flex; flex-direction: column; background: var(--white); }
.t9-header-bg {
  background: #111827; color: white; padding: 40px 45px 60px 45px;
  position: relative;
}
/* Fake torn paper effect using polygon */
.t9-header-bg::after {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 15px;
  background: var(--white);
  clip-path: polygon(0% 100%, 5% 0%, 10% 100%, 15% 15%, 20% 100%, 25% 5%, 30% 100%, 35% 20%, 40% 100%, 45% 10%, 50% 100%, 55% 5%, 60% 100%, 65% 15%, 70% 100%, 75% 0%, 80% 100%, 85% 10%, 90% 100%, 95% 5%, 100% 100%);
}
.t9-header-content { display: flex; align-items: center; gap: 30px; }
.t9-img { width: 120px; height: 120px; object-fit: cover; border: 3px solid #374151; filter: grayscale(100%);}
.t9-name { font-size: 38px; font-weight: 700; text-transform: uppercase; margin-bottom: 5px; color: white;}
.t9-job { font-size: 16px; color: var(--accent-green); letter-spacing: 2px;}
.t9-contact { display: flex; gap: 15px; font-size: 11px; margin-top: 15px; color: #9ca3af; }
.t9-body { padding: 30px 45px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px; flex: 1; }
.t9-section-title { font-size: 16px; font-weight: 700; color: #111827; border-bottom: 2px solid #111827; padding-bottom: 5px; margin-bottom: 15px; display: inline-block; text-transform: uppercase; }
.t9-item-header { display: flex; justify-content: space-between; align-items: baseline; }
.t9-item-date { font-size: 11px; background: #111827; color: white; padding: 2px 6px; border-radius: 3px; }

/* =========================================
   T10: Y2K SCRAPBOOK (Craft paper, tape, handwriting vibe)
   ========================================= */
.t10-container {
  height: 100%; padding: 40px; background: #fdfbf7;
  background-image: radial-gradient(#d1d5db 1px, transparent 1px); background-size: 20px 20px;
}
.t10-paper { background: white; padding: 30px; box-shadow: 2px 4px 15px rgba(0,0,0,0.1); position: relative; border: 1px solid #e5e7eb; height: 100%;}
.t10-tape {
  position: absolute; top: -10px; left: 50%; transform: translateX(-50%) rotate(-2deg);
  width: 100px; height: 25px; background: rgba(255, 255, 255, 0.4);
  box-shadow: 0 1px 3px rgba(0,0,0,0.2); backdrop-filter: blur(2px); z-index: 10;
}
.t10-header { display: flex; gap: 20px; align-items: flex-start; margin-bottom: 25px;}
.t10-img-box { position: relative; }
.t10-img { width: 110px; height: 110px; object-fit: cover; border: 4px solid white; box-shadow: 2px 2px 5px rgba(0,0,0,0.2); transform: rotate(-3deg); }
.t10-img-tape { position: absolute; top: -5px; left: -10px; width: 40px; height: 15px; background: rgba(255,255,255,0.5); transform: rotate(-45deg); box-shadow: 0 1px 2px rgba(0,0,0,0.1);}
.t10-name { font-size: 34px; font-weight: 800; color: #1f2937; letter-spacing: -1px; text-decoration: underline; text-decoration-color: var(--accent-green); text-decoration-thickness: 4px; margin-bottom: 5px; }
.t10-job { background: var(--accent-green); color: white; display: inline-block; padding: 4px 10px; font-weight: 700; transform: rotate(1deg); }
.t10-section-title { font-size: 18px; font-weight: 800; color: #111827; margin-bottom: 10px; background: #f3f4f6; padding: 4px 10px; border-left: 4px solid var(--accent-green); display: inline-block; transform: rotate(-1deg);}
.t10-contact { font-size: 12px; margin-top: 10px; border: 1px dashed #9ca3af; padding: 10px; }
.t10-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }

/* =========================================
   T11: GEOMETRIC BLOCKS (Colorful Modern)
   ========================================= */
.t11-container { height: 100%; display: flex; }
.t11-sidebar { width: 30%; background: #1e3a8a; color: white; display: flex; flex-direction: column;}
.t11-sidebar-top { padding: 40px 20px; flex: 1; }
.t11-sidebar-bottom { background: #ea580c; padding: 30px 20px; }
.t11-main { width: 70%; background: white; padding: 40px 35px; position: relative; }
/* Decorative shape */
.t11-main::before { content:''; position:absolute; top:0; right: 0; width: 80px; height: 80px; background: #fbbf24; border-bottom-left-radius: 100%; }
.t11-img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 50%; border: 4px solid #ea580c; margin-bottom: 20px; }
.t11-name { font-size: 36px; font-weight: 800; color: #1e3a8a; line-height: 1.1; margin-bottom: 5px; }
.t11-job { font-size: 15px; color: #ea580c; font-weight: 700; text-transform: uppercase; margin-bottom: 30px;}
.t11-section-title { font-size: 16px; font-weight: 800; color: #1e3a8a; display: flex; align-items: center; gap: 10px; margin-bottom: 15px; }
.t11-section-title::after { content: ''; flex: 1; height: 2px; background: #e5e7eb; }
.t11-contact-item { font-size: 11px; margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
.t11-badge { background: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 4px; font-size: 11px; margin-bottom: 5px; display: inline-block; margin-right: 5px; }

/* =========================================
   T12: FASHION MAGAZINE (Elegant Editorial)
   ========================================= */
.t12-container { padding: 40px 45px; height: 100%; background: #fafafa; }
.t12-header { display: flex; justify-content: space-between; border-bottom: 1px solid #111827; padding-bottom: 20px; margin-bottom: 20px;}
.t12-title-box { width: 60%; }
.t12-name { font-size: 42px; font-weight: 300; letter-spacing: 2px; color: #111827; text-transform: uppercase; margin-bottom: 10px;}
.t12-job { font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #4b5563; text-transform: uppercase; }
.t12-img-box { width: 35%; text-align: right; }
.t12-img { width: 120px; height: 120px; object-fit: cover; border-radius: 0; filter: contrast(120%) grayscale(20%); border: 1px solid #d1d5db; padding: 4px; background: white;}
.t12-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; }
.t12-section-title { font-size: 14px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; border-top: 1px solid #111827; border-bottom: 1px solid #111827; padding: 6px 0; margin-bottom: 15px; text-align: center; }
.t12-item-header { display: flex; justify-content: space-between; margin-bottom: 2px;}
.t12-contact { font-size: 11px; text-align: right; line-height: 1.8; letter-spacing: 1px;}
.t12-skills p { font-size: 12px; line-height: 1.6; margin-bottom: 10px; text-transform: uppercase; border-bottom: 1px dotted #d1d5db; padding-bottom: 4px;}
`;

fs.writeFileSync('src/index.css', css);
