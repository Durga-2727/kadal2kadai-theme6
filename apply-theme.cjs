const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, fileList);
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.css')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

// Mint Lime Fresh Catch Palette:
// Primary:    #10B981 (Emerald Mint)
// Accent:     #A3E635 (Lime Green)
// Secondary:  #ECFCCB (Light Lime)
// Background: #F7FEE7 (Lime White)
// Dark base:  #064E3B (Deep Emerald)
// Hover darks:#059669 (Darker Mint)
// Accent hover: #84CC16 (Darker Lime)
// Accent darkest: #65A30D (Darkest Lime)

const replacements = [
  // === SIMPLE GLOBAL HEX REPLACEMENTS ===
  // Order matters: do specific/longer matches first to avoid partial replacements.

  // Dark base
  ['#1B3A4B', '#064E3B'],

  // Primary
  ['#FF7F50', '#10B981'],

  // Accent
  ['#14B8A6', '#A3E635'],

  // Secondary
  ['#FDE68A', '#ECFCCB'],

  // Background
  ['#FFFDF7', '#F7FEE7'],

  // Hover/darker variants
  ['#E96D3E', '#059669'],
  ['#0D9488', '#84CC16'],
  ['#0F766E', '#65A30D'],
];

const files = getAllFiles(srcDir);

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');

  for (const [from, to] of replacements) {
    // Replace all occurrences globally (case-sensitive)
    content = content.split(from).join(to);
  }

  fs.writeFileSync(file, content, 'utf8');
}

console.log('Mint Lime Fresh Catch theme applied successfully!');
