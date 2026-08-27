const fs = require('fs');

// 1. Update App.jsx to apply theme styles
let appCode = fs.readFileSync('src/App.jsx', 'utf8');

const themeObject = `
const themes = {
  emerald: {
    '--primary-green': '#064e3b',
    '--secondary-green': '#047857',
    '--accent-green': '#10b981',
    '--primary-teal': '#0f766e',
    '--secondary-teal': '#14b8a6',
  },
  blue: {
    '--primary-green': '#1e3a8a',
    '--secondary-green': '#1d4ed8',
    '--accent-green': '#3b82f6',
    '--primary-teal': '#312e81',
    '--secondary-teal': '#4338ca',
  },
  purple: {
    '--primary-green': '#4c1d95',
    '--secondary-green': '#6d28d9',
    '--accent-green': '#8b5cf6',
    '--primary-teal': '#701a75',
    '--secondary-teal': '#a21caf',
  },
  rose: {
    '--primary-green': '#881337',
    '--secondary-green': '#be123c',
    '--accent-green': '#f43f5e',
    '--primary-teal': '#831843',
    '--secondary-teal': '#be185d',
  },
  slate: {
    '--primary-green': '#0f172a',
    '--secondary-green': '#334155',
    '--accent-green': '#64748b',
    '--primary-teal': '#1e293b',
    '--secondary-teal': '#475569',
  }
};
`;

if (!appCode.includes('const themes =')) {
  appCode = appCode.replace("const App = () => {", themeObject + "\nconst App = () => {");
}

appCode = appCode.replace(/<div className="resume-scale-wrapper">/g, "<div className=\"resume-scale-wrapper\" style={themes[data.themeColor || 'emerald']}>");

fs.writeFileSync('src/App.jsx', appCode);


// 2. Update EditorPanel.jsx to add color picker
let editorCode = fs.readFileSync('src/EditorPanel.jsx', 'utf8');

const colorPickerUI = `
        <div className="editor-card">
          <h3 className="section-title">โทนสี (Color Theme)</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { id: 'emerald', color: '#10b981' },
              { id: 'blue', color: '#3b82f6' },
              { id: 'purple', color: '#8b5cf6' },
              { id: 'rose', color: '#f43f5e' },
              { id: 'slate', color: '#64748b' },
            ].map(theme => (
              <button
                key={theme.id}
                onClick={() => handleChange('themeColor', theme.id)}
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: theme.color,
                  border: data.themeColor === theme.id || (!data.themeColor && theme.id === 'emerald') ? '3px solid #1e293b' : 'none',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
                title={theme.id}
              />
            ))}
          </div>
        </div>
`;

if (!editorCode.includes('โทนสี (Color Theme)')) {
  editorCode = editorCode.replace('<div className="editor-content">', '<div className="editor-content">\n' + colorPickerUI);
}

fs.writeFileSync('src/EditorPanel.jsx', editorCode);
