const fs = require('fs');
const files = ['Scene3_Discovery', 'Scene4_Ready', 'Scene5_Countdown', 'Scene6_Cake', 'Scene7_Reveal', 'Scene8_Finale'];

files.forEach(f => {
  const content = `import React from 'react';\n\nexport default function ${f}({onComplete}) {\n  return (\n    <div className="w-full h-screen flex flex-col items-center justify-center bg-black text-white">\n      <h2>${f}</h2>\n      <button onClick={onComplete} className="mt-4 px-4 py-2 border rounded">Next</button>\n    </div>\n  );\n}\n`;
  fs.writeFileSync(`src/scenes/${f}.jsx`, content, 'utf8');
});
