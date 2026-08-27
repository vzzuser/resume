const fs = require('fs');

let css = fs.readFileSync('src/index.css', 'utf8');

// Reduce spacing for T1
css = css.replace(/padding: 50px 60px;/g, 'padding: 40px 50px;');
css = css.replace(/margin-bottom: 25px;/g, 'margin-bottom: 15px;');
css = css.replace(/font-size: 42px;/g, 'font-size: 28px;');
css = css.replace(/font-size: 18px;/g, 'font-size: 14px;'); // T1 section title
css = css.replace(/font-size: 16px;/g, 'font-size: 13px;'); // T1 item title
css = css.replace(/font-size: 14px;/g, 'font-size: 12px;'); // T1 profile text & subtitle
css = css.replace(/font-size: 13.5px;/g, 'font-size: 11px;'); // T1 bullets
css = css.replace(/font-size: 13px;/g, 'font-size: 11px;'); // T1 dates & badges

// Reduce spacing for T2
css = css.replace(/padding: 45px 30px;/g, 'padding: 30px 20px;');
css = css.replace(/padding: 50px 45px;/g, 'padding: 30px 30px;');
css = css.replace(/margin-bottom: 35px;/g, 'margin-bottom: 20px;');
css = css.replace(/font-size: 40px;/g, 'font-size: 26px;'); // T2 name
css = css.replace(/width: 140px;/g, 'width: 100px;'); // T2 img
css = css.replace(/height: 140px;/g, 'height: 100px;'); // T2 img

// Add Template 3
css += `
/* =========================================
   Template 3: MINIMALIST
   ========================================= */
.t3-container {
  padding: 40px 50px;
  height: 100%;
}
.t3-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px solid var(--text-dark);
  padding-bottom: 15px;
  margin-bottom: 20px;
}
.t3-name {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-dark);
  text-transform: uppercase;
}
.t3-job {
  font-size: 14px;
  color: var(--text-light);
  font-weight: 500;
  text-transform: uppercase;
  margin-top: 5px;
}
.t3-contact {
  text-align: right;
  font-size: 11px;
  color: var(--text-dark);
  line-height: 1.5;
}
.t3-section {
  margin-bottom: 20px;
}
.t3-section-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-dark);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 10px;
}
.t3-profile {
  font-size: 12px;
  line-height: 1.6;
}
.t3-item {
  margin-bottom: 12px;
}
.t3-item-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.t3-item-title {
  font-size: 13px;
  font-weight: 600;
}
.t3-item-date {
  font-size: 11px;
  color: var(--text-light);
}
.t3-item-subtitle {
  font-size: 12px;
  font-weight: 500;
  font-style: italic;
  margin-bottom: 4px;
}
.t3-bullets {
  margin: 0;
  padding-left: 15px;
  font-size: 11px;
  line-height: 1.5;
}
.t3-skills {
  font-size: 12px;
  line-height: 1.6;
}
`;

fs.writeFileSync('src/index.css', css);
