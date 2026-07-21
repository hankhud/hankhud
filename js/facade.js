// Procedurally builds an SVG "exterior" illustration for a restaurant.
// Each `style` gets its own hand-built template so buildings read as visually distinct,
// not just recolored boxes. Palette colors come from restaurants.js.

function escapeXML(str) {
  return String(str).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
}

function signText(r, size) {
  return `<text x="120" y="${size === "small" ? 118 : 118}" text-anchor="middle"
    font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#2b2118">${escapeXML(r.name)}</text>`;
}

function buildFacadeSVG(r, size = "large") {
  const p = r.palette;
  const body = FACADE_BUILDERS[r.style] ? FACADE_BUILDERS[r.style](r, p) : FACADE_BUILDERS.stucco(r, p);
  return `
  <svg viewBox="0 0 240 260" xmlns="http://www.w3.org/2000/svg" class="facade-svg facade-${r.style}">
    <rect x="0" y="0" width="240" height="260" fill="#cfe8f5"/>
    <rect x="0" y="220" width="240" height="40" fill="#8d8f8a"/>
    <rect x="0" y="216" width="240" height="6" fill="#c9c9c2"/>
    ${body}
  </svg>`;
}

const FACADE_BUILDERS = {

  // --- American Diner: chrome & neon roadside stop ---
  diner: (r, p) => `
    <rect x="20" y="90" width="200" height="130" fill="${p.wall}"/>
    <rect x="20" y="90" width="200" height="14" fill="${p.roof}"/>
    <rect x="20" y="80" width="200" height="10" fill="${p.accent}"/>
    ${[0,1,2,3,4].map(i => `<rect x="${28 + i*36}" y="80" width="18" height="10" fill="${i%2? p.accent : p.trim}"/>`).join("")}
    <rect x="30" y="120" width="180" height="46" fill="#dff1f7" stroke="#2b2118" stroke-width="2"/>
    ${[0,1,2,3,4].map(i => `<line x1="${30+i*36}" y1="120" x2="${30+i*36}" y2="166" stroke="#2b2118" stroke-width="2"/>`).join("")}
    ${[0,1,2,3,4,5].map(i => `<circle cx="${40+i*30}" cy="150" r="6" fill="#b23a2f"/><rect x="${37+i*30}" y="156" width="6" height="10" fill="#8a8a8a"/>`).join("")}
    <circle cx="196" cy="100" r="16" fill="#fff8e0" stroke="${p.accent}" stroke-width="3"/>
    <text x="196" y="105" text-anchor="middle" font-size="16" font-weight="bold" fill="${p.accent}">★</text>
    <rect x="105" y="180" width="30" height="40" fill="${p.door}"/>
    <circle cx="120" cy="198" r="6" fill="#dff1f7"/>
    <rect x="20" y="210" width="200" height="10" fill="#2b2118"/>
    ${signText(r)}
  `,

  // --- Italian trattoria: warm stucco, string lights, terracotta roof ---
  stucco: (r, p) => `
    <polygon points="15,90 120,45 225,90" fill="${p.roof}"/>
    <rect x="20" y="90" width="200" height="130" fill="${p.wall}"/>
    ${[0,1,2].map(i => `
      <path d="M${45+i*70},95 a15,15 0 0 1 30,0 v25 h-30 z" fill="#eef6fa" stroke="${p.trim}" stroke-width="3"/>
    `).join("")}
    <path d="M25,100 Q120,130 215,100" fill="none" stroke="#5a4632" stroke-width="2"/>
    ${Array.from({length:9}).map((_,i) => `<circle cx="${28+i*23}" cy="${100 + Math.sin(i)*6 + 14}" r="3" fill="#f2d98a"/>`).join("")}
    <rect x="100" y="175" width="40" height="45" fill="${p.door}"/>
    <circle cx="132" cy="197" r="2.5" fill="#f2d98a"/>
    <rect x="30" y="195" width="26" height="16" fill="#3f7d3a"/>
    <rect x="184" y="195" width="26" height="16" fill="#3f7d3a"/>
    <rect x="80" y="140" width="80" height="18" fill="${p.trim}" rx="2"/>
    ${signText(r)}
  `,

  // --- Japanese: dark cedar, noren curtain, paper lanterns, koi pond ---
  wood: (r, p) => `
    <polygon points="10,95 120,55 230,95 210,95 120,68 30,95" fill="${p.roof}"/>
    <rect x="25" y="95" width="190" height="125" fill="${p.wall}"/>
    ${[0,1,2,3,4,5].map(i => `<line x1="${25+i*32}" y1="95" x2="${25+i*32}" y2="220" stroke="#241812" stroke-width="1"/>`).join("")}
    <rect x="60" y="105" width="45" height="35" fill="#e9dcc3" stroke="#241812" stroke-width="2"/>
    <rect x="135" y="105" width="45" height="35" fill="#e9dcc3" stroke="#241812" stroke-width="2"/>
    <line x1="82" y1="105" x2="82" y2="140" stroke="#241812"/>
    <line x1="157" y1="105" x2="157" y2="140" stroke="#241812"/>
    <rect x="95" y="150" width="50" height="70" fill="${p.accent}" opacity="0.85"/>
    <line x1="120" y1="150" x2="120" y2="185" stroke="#f2ece0" stroke-width="2"/>
    <circle cx="45" cy="170" r="9" fill="#e8534f"/><rect x="42" y="160" width="6" height="10" fill="#5a4632"/>
    <circle cx="195" cy="170" r="9" fill="#e8534f"/><rect x="192" y="160" width="6" height="10" fill="#5a4632"/>
    <ellipse cx="120" cy="230" rx="60" ry="10" fill="#4d7fa3" opacity="0.7"/>
    ${signText(r)}
  `,

  // --- Mexican cantina: bright adobe, papel picado, arched door ---
  cantina: (r, p) => `
    <rect x="20" y="95" width="200" height="125" fill="${p.wall}"/>
    <rect x="20" y="90" width="200" height="10" fill="${p.roof}"/>
    ${Array.from({length:8}).map((_,i) => `
      <polygon points="${25+i*26},92 ${25+i*26+22},92 ${25+i*26+11},108" fill="${i%3===0? p.trim : (i%3===1? p.accent : '#e8534f')}"/>
    `).join("")}
    <path d="M95,220 v-40 a25,25 0 0 1 50,0 v40 z" fill="${p.door}"/>
    <path d="M100,220 v-36 a20,20 0 0 1 40,0 v36 z" fill="#3a2418"/>
    <rect x="35" y="140" width="30" height="30" fill="#f7e3b0" stroke="#7a3b2e" stroke-width="3"/>
    <rect x="175" y="140" width="30" height="30" fill="#f7e3b0" stroke="#7a3b2e" stroke-width="3"/>
    <rect x="20" y="210" width="200" height="10" fill="${p.accent}"/>
    ${signText(r)}
  `,

  // --- Vegan cafe: glass front, green roofline, living wall ---
  glass: (r, p) => `
    <rect x="20" y="85" width="200" height="10" fill="${p.roof}"/>
    <rect x="20" y="95" width="200" height="125" fill="${p.wall}"/>
    <rect x="35" y="105" width="170" height="80" fill="#bfe3e0" stroke="${p.trim}" stroke-width="4"/>
    <line x1="120" y1="105" x2="120" y2="185" stroke="${p.trim}" stroke-width="3"/>
    <line x1="35" y1="145" x2="205" y2="145" stroke="${p.trim}" stroke-width="3"/>
    <rect x="22" y="97" width="16" height="120" fill="#2f6f5b"/>
    ${Array.from({length:10}).map((_,i)=>`<circle cx="30" cy="${102+i*11}" r="4" fill="${i%2? '#8bc48a':'#5fae6f'}"/>`).join("")}
    <rect x="105" y="188" width="30" height="32" fill="#eef6f4" stroke="${p.trim}" stroke-width="3"/>
    <rect x="40" y="200" width="18" height="20" fill="#7a5230"/><circle cx="49" cy="196" r="10" fill="#5fae6f"/>
    ${signText(r)}
  `,

  // --- Seafood harbor grill: clapboard, portholes, deck ---
  nautical: (r, p) => `
    <polygon points="15,90 120,50 225,90" fill="${p.roof}"/>
    <g>
      ${Array.from({length:13}).map((_,i)=>`<rect x="20" y="${90+i*10}" width="200" height="9" fill="${p.wall}" stroke="#173c4a" stroke-width="0.5"/>`).join("")}
    </g>
    <circle cx="70" cy="130" r="18" fill="#eaf3ee" stroke="${p.trim}" stroke-width="4"/>
    <circle cx="70" cy="130" r="10" fill="#4d7fa3"/>
    <circle cx="170" cy="130" r="18" fill="#eaf3ee" stroke="${p.trim}" stroke-width="4"/>
    <circle cx="170" cy="130" r="10" fill="#4d7fa3"/>
    <rect x="103" y="170" width="34" height="50" fill="${p.door}"/>
    <circle cx="120" cy="195" r="9" fill="#eaf3ee" stroke="${p.trim}" stroke-width="2"/>
    <rect x="15" y="215" width="210" height="8" fill="#8a6a45"/>
    ${Array.from({length:14}).map((_,i)=>`<line x1="${18+i*15}" y1="215" x2="${18+i*15}" y2="223" stroke="#5a4632"/>`).join("")}
    <path d="M120,160 l-6,15 h12 z" fill="${p.accent}"/>
    ${signText(r)}
  `,

  // --- Indian: terracotta arches, brass lanterns ---
  terracotta: (r, p) => `
    <rect x="20" y="95" width="200" height="125" fill="${p.wall}"/>
    <rect x="20" y="88" width="200" height="10" fill="${p.roof}"/>
    ${[0,1,2].map(i => `
      <path d="M${40+i*70},135 v-20 a17,17 0 0 1 34,0 v20 z" fill="#f2d9a1" stroke="${p.roof}" stroke-width="3"/>
    `).join("")}
    <path d="M100,220 v-45 a20,20 0 0 1 40,0 v45 z" fill="${p.door}"/>
    <path d="M104,220 v-40 a16,16 0 0 1 32,0 v40 z" fill="#2c150a"/>
    <circle cx="45" cy="150" r="6" fill="${p.accent}"/><line x1="45" y1="140" x2="45" y2="130" stroke="#4a2312"/>
    <circle cx="195" cy="150" r="6" fill="${p.accent}"/><line x1="195" y1="140" x2="195" y2="130" stroke="#4a2312"/>
    ${Array.from({length:10}).map((_,i)=>`<rect x="${20+i*20}" y="210" width="10" height="10" fill="${i%2? p.accent : p.trim}"/>`).join("")}
    ${signText(r)}
  `,

  // --- French cafe: pastel pink, striped awning, bistro table ---
  pastel: (r, p) => `
    <rect x="20" y="95" width="200" height="125" fill="${p.wall}"/>
    <rect x="20" y="88" width="200" height="8" fill="${p.roof}"/>
    <path d="M30,100 h180 l-14,26 h-152 z" fill="${p.trim}"/>
    ${Array.from({length:10}).map((_,i)=>`<polygon points="${32+i*18},126 ${32+i*18+9},126 ${32+i*18+13},136 ${32+i*18-4},136" fill="${i%2? p.accent : p.trim}"/>`).join("")}
    <rect x="40" y="140" width="45" height="35" fill="#eef6f4" stroke="${p.trim}" stroke-width="3"/>
    <rect x="155" y="140" width="45" height="35" fill="#eef6f4" stroke="${p.trim}" stroke-width="3"/>
    <rect x="40" y="178" width="45" height="10" fill="#c9707e"/>
    <rect x="155" y="178" width="45" height="10" fill="#c9707e"/>
    <rect x="103" y="150" width="34" height="70" fill="${p.door}"/>
    <circle cx="128" cy="185" r="2.5" fill="#f2d98a"/>
    <circle cx="70" cy="205" r="10" fill="#fff" stroke="#8a8a8a" stroke-width="2"/>
    <line x1="70" y1="215" x2="70" y2="220" stroke="#8a8a8a" stroke-width="2"/>
    <circle cx="55" cy="222" r="4" fill="none" stroke="#8a8a8a" stroke-width="2"/>
    <circle cx="85" cy="222" r="4" fill="none" stroke="#8a8a8a" stroke-width="2"/>
    ${signText(r)}
  `
};
