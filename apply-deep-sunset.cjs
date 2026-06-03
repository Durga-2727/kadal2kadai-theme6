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

// Deep Sunset Harbor Palette:
// Primary: #DC2626
// Accent: #FB923C
// Secondary (Dark Base): #7C2D12
// Background Tone: #FFF7ED
// Primary Hover: #991B1B (Dark Red)
// Lighter Accent: #FDBA74 (Light Orange)

const replacements = [
  // Dark base / Text
  ['#03045E', '#7C2D12'],
  ['#03045e', '#7C2D12'],

  // Primary
  ['#0077B6', '#DC2626'],
  ['#0077b6', '#DC2626'],

  // Accent / Borders
  ['#0096C7', '#FB923C'],
  ['#0096c7', '#FB923C'],

  // Lighter Accent / Highlights
  ['#00B4D8', '#FDBA74'],
  ['#00b4d8', '#FDBA74'],

  // Background
  ['#F8FBFD', '#FFF7ED'],
  ['#f8fbfd', '#FFF7ED'],

  // Primary Hover
  ['#023E8A', '#991B1B'],
  ['#023e8a', '#991B1B'],
  
  // Secondary background avatars (optional, to fit theme better)
  ['#0B1F3A', '#431407'],
  ['#E85A3A', '#EA580C'],
];

const files = getAllFiles(srcDir);

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  for (const [from, to] of replacements) {
    // Replace all occurrences
    content = content.split(from).join(to);
  }

  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
}

console.log('Deep Sunset Harbor theme applied successfully!');
