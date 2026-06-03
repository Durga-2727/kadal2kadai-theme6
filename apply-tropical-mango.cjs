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

// Tropical Mango Palette
// Primary: #F97316
// Accent: #22C55E
// Secondary (Highlight): #FACC15
// Background: #FFFBEB
// Dark Base (Text): #064E3B (Dark Tropical Green for contrast)
// Hover Dark: #C2410C

const replacements = [
  // Dark base / Text
  ['#7C2D12', '#064E3B'],
  ['#7c2d12', '#064E3B'],

  // Primary
  ['#DC2626', '#F97316'],
  ['#dc2626', '#F97316'],

  // Accent
  ['#FB923C', '#22C55E'],
  ['#fb923c', '#22C55E'],

  // Secondary Highlight
  ['#FDBA74', '#FACC15'],
  ['#fdba74', '#FACC15'],

  // Background
  ['#FFF7ED', '#FFFBEB'],
  ['#fff7ed', '#FFFBEB'],

  // Primary Hover
  ['#991B1B', '#C2410C'],
  ['#991b1b', '#C2410C'],
  
  // Secondary background avatars
  ['#431407', '#064E3B'],
  ['#EA580C', '#EAB308'],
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

console.log('Tropical Mango theme applied successfully!');
