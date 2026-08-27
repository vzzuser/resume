const fs = require('fs');

let app = fs.readFileSync('src/App.jsx', 'utf8');
app = app.replace(/\\'Kanit\\'/g, "'Kanit'");
fs.writeFileSync('src/App.jsx', app);

let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/\\'Anton\\'/g, "'Anton'");
css = css.replace(/\\'Kanit\\'/g, "'Kanit'");
css = css.replace(/\\'Kalam\\'/g, "'Kalam'");
fs.writeFileSync('src/index.css', css);
