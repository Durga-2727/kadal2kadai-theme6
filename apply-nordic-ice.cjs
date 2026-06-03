const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, fileList);
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.css')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

// Nordic Ice Palette
// Primary: #2563EB
// Accent: #E0F2FE
// Secondary: #94A3B8
// Background: #F8FAFC
// Dark Base (Text): #0F172A (Crisp Dark Slate)
// Primary Hover: #1D4ED8 (Darker Blue)

const replacements = [
  // Dark base / Text
  ['#064E3B', '#0F172A'],
  ['#064e3b', '#0F172A'],

  // Primary
  ['#F97316', '#2563EB'],
  ['#f97316', '#2563EB'],

  // Accent
  ['#22C55E', '#E0F2FE'],
  ['#22c55e', '#E0F2FE'],

  // Secondary Highlight
  ['#FACC15', '#94A3B8'],
  ['#facc15', '#94A3B8'],

  // Background
  ['#FFFBEB', '#F8FAFC'],
  ['#fffbeb', '#F8FAFC'],

  // Primary Hover
  ['#C2410C', '#1D4ED8'],
  ['#c2410c', '#1D4ED8'],
  
  // Secondary background avatars
  ['#EAB308', '#64748B'],
  ['#eab308', '#64748B'],
];

const files = getAllFiles(srcDir);

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  for (const [from, to] of replacements) {
    // Replace all occurrences (globally)
    content = content.split(from).join(to);
  }

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
}

console.log('Nordic Ice theme applied successfully!');
