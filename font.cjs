const fs = require('fs');

let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/'Kanit'/g, "'Sarabun'");
fs.writeFileSync('src/index.css', css);
