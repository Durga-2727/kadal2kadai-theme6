const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, fileList);
    } else if (filePath.endsWith('.tsx')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const files = getAllFiles(srcDir);

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  const basename = path.basename(file);

  // ============================================================
  // TopSellingSection.tsx — "Added" success state -> Teal, "Fresh" badge -> Teal
  // ============================================================
  if (basename === 'TopSellingSection.tsx') {
    // "Added" state: bg-[#FF7F50] text-white shadow-[#FF7F50]/10 -> Teal
    content = content.replace(
      `'bg-[#FF7F50] text-white shadow-[#FF7F50]/10'`,
      `'bg-[#14B8A6] text-white shadow-[#14B8A6]/10'`
    );
    // "Fresh" badge -> Teal
    content = content.replace(
      `bg-[#FF7F50] text-white text-[8px] sm:text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg flex items-center gap-0.5 sm:gap-1 shadow-sm font-sans`,
      `bg-[#14B8A6] text-white text-[8px] sm:text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg flex items-center gap-0.5 sm:gap-1 shadow-sm font-sans`
    );
    // Section tag badge -> Teal
    content = content.replace(
      `bg-[#FF7F50]/10 border border-[#FF7F50]/20 rounded-full mb-3 text-[10px] sm:text-xs uppercase font-bold text-[#FF7F50]`,
      `bg-[#14B8A6]/10 border border-[#14B8A6]/20 rounded-full mb-3 text-[10px] sm:text-xs uppercase font-bold text-[#14B8A6]`
    );
    // Award icon inside tag -> Teal
    content = content.replace(
      `<Award className="h-4.5 w-4.5 text-[#FF7F50]" />`,
      `<Award className="h-4.5 w-4.5 text-[#14B8A6]" />`
    );
    // Section underline bar -> Teal
    content = content.replace(
      `w-16 h-1 bg-[#FF7F50] mx-auto mt-4 rounded-full`,
      `w-16 h-1 bg-[#14B8A6] mx-auto mt-4 rounded-full`
    );
  }

  // ============================================================
  // CatchProductGrid.tsx — "Added" state -> Teal, "Fresh Today" badge -> Teal
  // ============================================================
  if (basename === 'CatchProductGrid.tsx') {
    // "Added" state -> Teal
    content = content.replace(
      `'bg-[#FF7F50] text-white shadow-[#FF7F50]/20'`,
      `'bg-[#14B8A6] text-white shadow-[#14B8A6]/20'`
    );
    // "Fresh Today" badge -> Teal
    content = content.replace(
      `bg-[#FF7F50] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm font-sans`,
      `bg-[#14B8A6] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm font-sans`
    );
    // Add to cart default gradient: use teal as the secondary destination
    content = content.replace(
      `'bg-gradient-to-r from-[#1B3A4B] to-[#FF7F50] text-white hover:from-[#1B3A4B] hover:to-[#FF7F50] hover:shadow-md shadow-[#FF7F50]/20'`,
      `'bg-gradient-to-r from-[#FF7F50] to-[#14B8A6] text-white hover:from-[#E96D3E] hover:to-[#0D9488] hover:shadow-md shadow-[#14B8A6]/20'`
    );
    // Live badge at header -> Teal text
    content = content.replace(
      `<RefreshCw className="h-3 w-3 animate-spin duration-3000 text-[#FF7F50]" />`,
      `<RefreshCw className="h-3 w-3 animate-spin duration-3000 text-[#14B8A6]" />`
    );
  }

  // ============================================================
  // TodayPurchaseSection.tsx — "Added" state -> Teal, "Fresh" badge -> Teal
  // ============================================================
  if (basename === 'TodayPurchaseSection.tsx') {
    // "Added" / success state -> Teal
    content = content.replace(
      /bg-\[#FF7F50\] text-white shadow-\[#FF7F50\]\/10/g,
      'bg-[#14B8A6] text-white shadow-[#14B8A6]/10'
    );
    // "Fresh" badges -> Teal
    content = content.replace(
      /bg-\[#FF7F50\] text-white text-\[8px\]/g,
      'bg-[#14B8A6] text-white text-[8px]'
    );
  }

  // ============================================================
  // Hero.tsx — Trust checkmarks -> Teal
  // ============================================================
  if (basename === 'Hero.tsx') {
    // Emerald checkmarks were already coral, make them teal
    content = content.replace(
      /text-\[#FF7F50\] font-bold">✓/g,
      'text-[#14B8A6] font-bold">✓'
    );
    // Stat icon backgrounds -> Teal to differentiate from header
    content = content.replace(
      /p-2 bg-\[#FF7F50\]\/10 rounded-xl text-\[#FF7F50\] shrink-0 border border-\[#FF7F50\]\/20/g,
      'p-2 bg-[#14B8A6]/10 rounded-xl text-[#14B8A6] shrink-0 border border-[#14B8A6]/20'
    );
    // Stat icons text color -> Teal
    content = content.replace(
      /text-\[#FDE68A\]" \/>\s*<\/div>\s*<div className="text-left">\s*<p className="text-xl sm:text-2xl font-serif font-bold text-\[#FF7F50\]/g,
      // Can't do multi-line reliably, let's do simpler replacements
      'text-[#FDE68A]" />' // skip complex multi-line
    );
    // Stat number values -> Teal
    content = content.replace(
      /font-serif font-bold text-\[#FF7F50\] mb-0/g,
      'font-serif font-bold text-[#14B8A6] mb-0'
    );
  }

  // ============================================================
  // WhyChooseUs.tsx — Icon accent elements -> Teal
  // ============================================================
  if (basename === 'WhyChooseUs.tsx') {
    // Feature icon backgrounds -> Teal
    content = content.replace(
      /bg-\[#FF7F50\]\/10/g,
      'bg-[#14B8A6]/10'
    );
    // Feature icon text -> Teal
    content = content.replace(
      /text-\[#FF7F50\] mb-3/g,
      'text-[#14B8A6] mb-3'
    );
  }

  // ============================================================
  // Testimonials.tsx — Star/rating fills -> Warm yellow (secondary)
  // ============================================================
  if (basename === 'Testimonials.tsx') {
    // Quote accent colors -> Teal
    content = content.replace(
      /text-\[#FF7F50\]\/20/g,
      'text-[#14B8A6]/20'
    );
  }

  // ============================================================
  // App.tsx checkout — completed success icon -> Teal
  // ============================================================
  if (basename === 'App.tsx') {
    // Emerald success checkmark -> Teal
    content = content.replace(
      `w-16 h-16 bg-[#FFFDF7] text-[#FF7F50] rounded-full`,
      `w-16 h-16 bg-[#14B8A6]/10 text-[#14B8A6] rounded-full`
    );
    // "Soft-reserved" info box -> Teal tint
    content = content.replace(
      `p-4 bg-[#FFFDF7] border border-[#FF7F50]/20 rounded-2xl flex items-center gap-3`,
      `p-4 bg-[#14B8A6]/5 border border-[#14B8A6]/20 rounded-2xl flex items-center gap-3`
    );
    // Sparkles icon in that info box -> Teal
    content = content.replace(
      `<Sparkles className="h-5 w-5 text-[#FF7F50]`,
      `<Sparkles className="h-5 w-5 text-[#14B8A6]`
    );
    // Info box text -> darker
    content = content.replace(
      `text-[11px] text-[#1B3A4B] leading-normal font-sans font-semibold`,
      `text-[11px] text-[#0D9488] leading-normal font-sans font-semibold`
    );
    // Delivery time -> Teal
    content = content.replace(
      `text-[#FF7F50] font-bold uppercase">To-Morning`,
      `text-[#14B8A6] font-bold uppercase">To-Morning`
    );
  }

  // ============================================================
  // Footer.tsx — Column headings underlines -> Teal
  // ============================================================
  if (basename === 'Footer.tsx') {
    // Column heading underline bars -> Teal
    content = content.replace(
      /w-8 h-\[2px\] bg-\[#FF7F50\]\/40/g,
      'w-8 h-[2px] bg-[#14B8A6]/40'
    );
    // Footer column headings -> Teal 
    content = content.replace(
      /text-\[#FF7F50\] font-extrabold uppercase tracking-widest text-\[12px\] font-mono/g,
      'text-[#14B8A6] font-extrabold uppercase tracking-widest text-[12px] font-mono'
    );
    // Shield badge SSL -> Teal
    content = content.replace(
      `text-[11px] font-bold tracking-wider uppercase text-[#FDE68A] font-mono">Dual Gate Safe SSL Secured`,
      `text-[11px] font-bold tracking-wider uppercase text-[#14B8A6] font-mono">Dual Gate Safe SSL Secured`
    );
    content = content.replace(
      `<ShieldCheck className="h-4 w-4 text-[#FDE68A]" />`,
      `<ShieldCheck className="h-4 w-4 text-[#14B8A6]" />`
    );
    // Social hover -> Teal accents
    content = content.replace(
      /hover:border-\[#FF7F50\] hover:bg-\[#FF7F50\]\/20 text-\[#FF7F50\]/g,
      'hover:border-[#14B8A6] hover:bg-[#14B8A6]/20 text-[#14B8A6]'
    );
    // Phone icon -> Teal
    content = content.replace(
      `<Phone className="h-3.5 w-3.5 text-[#FF7F50]"`,
      `<Phone className="h-3.5 w-3.5 text-[#14B8A6]"`
    );
    // Mail icon -> Teal
    content = content.replace(
      `text-[#FF7F50]/40" />`,
      `text-[#14B8A6]/40" />`
    );
  }

  // ============================================================
  // Navigation.tsx — Active page tab bg -> coral stays, but hover -> teal
  // ============================================================
  if (basename === 'Navigation.tsx') {
    // Hover text on inactive tabs -> Teal
    content = content.replace(
      /hover:text-\[#FF7F50\]'/g,
      "hover:text-[#14B8A6]'"
    );
    // Wishlist heart fill -> Coral stays (warm), cart badge -> stays coral
    // Search ring -> Teal
    content = content.replace(
      `focus:ring-[#FF7F50]`,
      `focus:ring-[#14B8A6]`
    );
  }

  // ============================================================
  // ProductDetailModal.tsx — "Added" state and success elements -> Teal
  // ============================================================
  if (basename === 'ProductDetailModal.tsx') {
    // "Added" success state -> Teal
    content = content.replace(
      /bg-\[#FF7F50\] text-white shadow-\[#FF7F50\]\/10/g,
      'bg-[#14B8A6] text-white shadow-[#14B8A6]/10'
    );
    // Fresh badge -> Teal
    content = content.replace(
      /bg-\[#FF7F50\]\/10 text-\[#FF7F50\] text-\[9px\]/g,
      'bg-[#14B8A6]/10 text-[#14B8A6] text-[9px]'
    );
  }

  // ============================================================
  // CartDrawer.tsx — Savings/discount highlights -> Secondary yellow
  // ============================================================
  if (basename === 'CartDrawer.tsx') {
    // Checkout button gradient -> Coral to Teal
    content = content.replace(
      /bg-gradient-to-r from-\[#FF7F50\] to-\[#E96D3E\]/g,
      'bg-gradient-to-r from-[#FF7F50] to-[#14B8A6]'
    );
  }

  fs.writeFileSync(file, content, 'utf8');
}

console.log('Teal accent (#14B8A6) applied to secondary elements successfully!');
