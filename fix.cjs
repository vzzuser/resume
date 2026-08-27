const fs = require('fs');
let c = fs.readFileSync('src/App.jsx', 'utf8');
c = c.replace(/fontFamily: 'Kanit'/g, 'fontFamily: "\\"Kanit\\", sans-serif"');
fs.writeFileSync('src/App.jsx', c);
