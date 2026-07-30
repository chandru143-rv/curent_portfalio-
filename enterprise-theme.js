import fs from 'fs';
import path from 'path';

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    filelist = fs.statSync(path.join(dir, file)).isDirectory()
      ? walkSync(path.join(dir, file), filelist)
      : filelist.concat(path.join(dir, file));
  });
  return filelist;
}

const files = walkSync('./src').filter(f => f.endsWith('.tsx'));

const replacements = [
  // 1. Remove all dark: variants
  { regex: /dark:[a-zA-Z0-9\-\/\[\]#]+\s?/g, replacement: '' },
  
  // 2. Remove shadow-lg, shadow-xl, shadow-2xl and replace with shadow-sm
  { regex: /\bshadow-(lg|xl|2xl)\b/g, replacement: 'shadow-sm' },
  { regex: /\bshadow-[a-z0-9]+\/[0-9]+\b/g, replacement: '' }, // remove colored shadows

  // 3. Buttons/Gradients to solid Indigo with Sky blue hover
  { regex: /\bbg-gradient-to-[a-z]+\s+from-[a-z]+-[0-9]+\s+(via-[a-z]+-[0-9]+\s+)?to-[a-z]+-[0-9]+\b/g, replacement: 'bg-indigo-600 hover:bg-sky-500' },
  { regex: /\bhover:from-[a-z]+-[0-9]+\s+hover:to-[a-z]+-[0-9]+\b/g, replacement: '' },

  // 4. Border colors to standard E5E7EB (gray-200)
  { regex: /\bborder-slate-200\b/g, replacement: 'border-gray-200' },
  { regex: /\bborder-slate-300\b/g, replacement: 'border-gray-200' },
  { regex: /\bborder-cyan-[0-9]+\/[0-9]+\b/g, replacement: 'border-gray-200' },
  { regex: /\bhover:border-[a-z]+-[0-9]+\/[0-9]+\b/g, replacement: 'hover:border-indigo-600' },

  // 5. General background/surface mappings (slate -> gray/white)
  { regex: /\bbg-slate-50\b/g, replacement: 'bg-[#FAFAFA]' },
  { regex: /\bbg-slate-100\b/g, replacement: 'bg-white' },
  { regex: /\bbg-slate-200\b/g, replacement: 'bg-white' },
  { regex: /\bbg-slate-300\b/g, replacement: 'bg-gray-50' },
  
  // 6. Text mappings (slate -> specific hex grays)
  { regex: /\btext-slate-900\b/g, replacement: 'text-gray-900' },
  { regex: /\btext-slate-800\b/g, replacement: 'text-gray-900' },
  { regex: /\btext-slate-700\b/g, replacement: 'text-gray-700' },
  { regex: /\btext-slate-600\b/g, replacement: 'text-gray-500' },
  { regex: /\btext-slate-500\b/g, replacement: 'text-gray-500' },

  // 7. Gradient text -> Solid text
  { regex: /\bgradient-text\b/g, replacement: 'text-indigo-600' },

  // 8. Fix tags (px-3 py-1 rounded-full text-xs font-medium bg-xyz text-xyz)
  // Replaced with: px-3 py-1 rounded-full text-xs font-mono bg-slate-100 text-indigo-600
  { regex: /\bbg-[a-z]+-[0-9]+\/[0-9]+\s+text-[a-z]+-[0-9]+\b/g, replacement: 'font-mono bg-slate-100 text-indigo-600' },
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  replacements.forEach(({regex, replacement}) => {
    // A small trick: apply repeatedly if global flag behaves weird, but it shouldn't here
    if (regex.test(content)) {
      content = content.replace(regex, replacement);
      changed = true;
    }
  });

  // Specifically clean up multiple spaces left behind by removal
  content = content.replace(/\s{2,}/g, ' ');

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
