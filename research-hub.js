(function(){
var W='fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
var TOOLS=[
 {id:'lectures',group:'notes',title:'Lecture Notes',desc:'Every lecture, organized by topic: density, stops & exposure, sensors, files, lenses, depth of field, perspective.',src:'research/lectures.html',tag:'Lectures',
  g:'radial-gradient(80% 140% at 100% 100%,#FDBA74 0%,transparent 55%),radial-gradient(70% 120% at 0% 0%,#22D3EE 0%,transparent 55%),linear-gradient(120deg,#0F172A,#3B1E7A 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 640 132" preserveAspectRatio="xMidYMid slice"><g transform="translate(170 16)"><g>'+(function(){var s='',c=['#E0473C','#3FA34D','#3FA34D','#3F6CC9'];for(var r=0;r<4;r++)for(var k=0;k<4;k++)s+='<rect x="'+(k*24)+'" y="'+(r*24)+'" width="21" height="21" rx="3" fill="'+c[(r%2)*2+(k%2)]+'" fill-opacity=".9"/>';return s;})()+'</g><g transform="translate(150 0)"><path d="M60 0 Q84 50 60 100 Q36 50 60 0Z" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2"/><path d="M-20 25 H60 L150 70 M-20 75 H60 L150 30" stroke="#FDE047" stroke-width="3" fill="none"/></g><g transform="translate(330 8)" fill="#fff"><rect width="64" height="84" rx="6" fill-opacity=".9"/><text x="32" y="36" text-anchor="middle" fill="#3B1E7A" style="font:900 16px Inter,sans-serif">JPEG</text><text x="32" y="60" text-anchor="middle" fill="#3B1E7A" style="font:800 12px Inter,sans-serif">0–255</text></g></g></svg>'},
 {id:'eq2',group:'cards',title:'Equations: Sensors & Exposure',desc:'Flashcards for the sensor and exposure formulas: SNR, stops and equivalent exposure, crop factor and pixel size.',src:'research/exam2-equations.html',tag:'Flashcards',
  g:'radial-gradient(80% 120% at 100% 100%,#34D399 0%,transparent 55%),linear-gradient(135deg,#0F172A,#1E3A8A 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><g transform="rotate(-6 240 70)"><rect x="176" y="30" width="124" height="80" rx="10" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-opacity=".5"/></g><rect x="166" y="26" width="124" height="80" rx="10" fill="#fff"/><text x="228" y="62" text-anchor="middle" fill="#1E3A8A" style="font:800 14px Inter,sans-serif">20·log(</text><text x="228" y="84" text-anchor="middle" fill="#1E3A8A" style="font:800 14px Inter,sans-serif">mean ÷ SD)</text><text x="70" y="84" fill="#fff" style="font:900 34px Inter,sans-serif">dB</text></svg>'},
 {id:'meter2',group:'meters',title:'Patch Meter',desc:'Upload your own ColorChecker photos and measure mean, std dev and SNR of the gray and black patches for every photo at once.',src:'research/patch-meter.html',tag:'Tool',
  g:'radial-gradient(80% 120% at 100% 0%,#FDE047 0%,transparent 50%),linear-gradient(135deg,#0F172A,#1E3A8A 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><rect x="150" y="16" width="160" height="100" rx="8" fill="#1A1A1C"/>'+['#735244','#C29682','#627A9D','#576C43','#8580B1','#67BDAA','#D67E2C','#505BA6','#C15A63','#5E3C6C','#9DBC40','#E0A32E','#F3F3F2','#C8C8C8','#A0A0A0','#7A7A79','#555555','#343434'].map(function(c,i){return '<rect x="'+(157+(i%6)*25.5)+'" y="'+(23+Math.floor(i/6)*30.5)+'" width="21" height="26" rx="2" fill="'+c+'"/>';}).join('')+'<rect x="230" y="81" width="26" height="30" fill="none" stroke="#FDE047" stroke-width="3"/><rect x="281" y="81" width="26" height="30" fill="none" stroke="#60A5FA" stroke-width="3"/><text x="60" y="62" fill="#fff" style="font:800 15px Inter,sans-serif">Mean 121.7</text><text x="60" y="84" fill="#FDE047" style="font:800 15px Inter,sans-serif">SD 2.25</text></svg>'},
 {id:'lenslab',group:'labs',title:'Nodal Points & Lens Types Lab',desc:'Lab 2: find the nodal point on a virtual nodal slide, measure focal length, combine lenses, calculate close-up lenses and the handheld shutter-speed rule.',src:'research/lens-lab.html',tag:'Lab 2',
  g:'radial-gradient(80% 140% at 100% 100%,#FDE047 0%,transparent 55%),radial-gradient(70% 120% at 0% 0%,#22D3EE 0%,transparent 55%),linear-gradient(120deg,#0F172A,#134E4A 55%,#0E7490)',
  art:'<svg viewBox="0 0 640 132" preserveAspectRatio="xMidYMid slice"><circle cx="170" cy="66" r="12" fill="#FDE047"/><g stroke="#FDE047" stroke-width="2.5" fill="none"><path d="M182 50 L330 50 L520 66 M182 66 L520 66 M182 82 L330 82 L520 66"/></g><path d="M330 30 Q352 66 330 102 Q308 66 330 30Z" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width="2"/><rect x="260" y="108" width="150" height="8" rx="3" fill="#fff" fill-opacity=".7"/><path d="M330 116 l-9 12 h18z" fill="#FDE047"/><circle cx="336" cy="66" r="5" fill="#F87171"/><line x1="520" y1="20" x2="520" y2="112" stroke="#fff" stroke-width="3"/><text x="540" y="72" fill="#fff" style="font:900 22px Inter,sans-serif">f</text></svg>'},
 {id:'imagelab',group:'labs',title:'Image Formation Lab',desc:'Lab 3: the 4×5 view camera, pinhole sizes, the f-number series, 1:1 and 2:1 reproduction, finding an unknown focal length, and chromatic aberration.',src:'research/image-lab.html',tag:'Lab 3',
  g:'radial-gradient(80% 140% at 100% 100%,#F472B6 0%,transparent 55%),radial-gradient(70% 120% at 0% 0%,#FDE047 0%,transparent 55%),linear-gradient(120deg,#1E1B4B,#4338CA 55%,#7C3AED)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><rect x="150" y="40" width="14" height="62" rx="3" fill="#fff"/><circle cx="157" cy="71" r="14" fill="#15131C" stroke="#fff" stroke-width="2"/><path d="M164 48 L270 30 L270 112 L164 94 Z" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2"/><rect x="270" y="24" width="12" height="94" rx="3" fill="#FDE047"/><text x="60" y="84" fill="#fff" style="font:900 34px Inter,sans-serif">4×5</text></svg>'},
 {id:'noise',group:'labs',title:'Noise & SNR Lab',desc:'Lab 1: shoot gray and black patches at every ISO, measure mean and std dev, calculate SNR, and graph it with and without noise reduction.',src:'research/noise-lab.html',tag:'Lab 1',
  g:'radial-gradient(80% 140% at 100% 100%,#F472B6 0%,transparent 55%),radial-gradient(70% 120% at 0% 0%,#818CF8 0%,transparent 55%),linear-gradient(120deg,#111827,#312E81 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 640 132" preserveAspectRatio="xMidYMid slice">'+(function(){var s='',sd=7;function r(){sd=(sd*9301+49297)%233280;return sd/233280;}for(var i=0;i<420;i++){var x=150+r()*150,y=14+r()*104,v=Math.round(90+r()*90);s+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="3" height="3" fill="rgb('+v+','+v+','+(v+10)+')" opacity=".9"/>';}return s;})()+'<rect x="150" y="14" width="150" height="104" fill="none" stroke="#FFE066" stroke-width="2.5" stroke-dasharray="7 5"/><g stroke="#fff" stroke-opacity=".35"><line x1="360" y1="116" x2="620" y2="116"/><line x1="360" y1="18" x2="360" y2="116"/></g><polyline points="370,30 410,40 450,52 490,64 530,78 570,92 610,104" fill="none" stroke="#fff" stroke-width="3"/><polyline points="370,30 410,36 450,44 490,52 530,60 570,70 610,78" fill="none" stroke="#FDBA74" stroke-width="3"/><g fill="#fff"><circle cx="370" cy="30" r="4"/><circle cx="450" cy="52" r="4"/><circle cx="530" cy="78" r="4"/><circle cx="610" cy="104" r="4"/></g></svg>'},
 {id:'journals',group:'journals',title:'Photo Journals',desc:'My weekly research on two photographers, with six photographs each.',src:'research/photo-journals.html',tag:'Research',
  g:'radial-gradient(90% 140% at 0% 100%,#FF7AB6 0%,transparent 55%),radial-gradient(80% 120% at 100% 0%,#8B5CF6 0%,transparent 60%),linear-gradient(120deg,#3B1E7A,#7A2E8E 60%,#C2417A)',
  art:'<svg viewBox="0 0 640 132" preserveAspectRatio="xMidYMid slice"><g opacity=".95"><rect x="150" y="26" width="520" height="80" rx="6" fill="#1B1426" fill-opacity=".55"/>'+(function(){var s='';for(var i=0;i<26;i++)s+='<rect x="'+(158+i*20)+'" y="31" width="10" height="7" rx="2" fill="#fff" fill-opacity=".85"/><rect x="'+(158+i*20)+'" y="94" width="10" height="7" rx="2" fill="#fff" fill-opacity=".85"/>';return s;})()+
  '<rect x="170" y="44" width="92" height="44" rx="4" fill="#FFB86B" fill-opacity=".9"/><rect x="272" y="44" width="92" height="44" rx="4" fill="#7FD1E8" fill-opacity=".9"/><rect x="374" y="44" width="92" height="44" rx="4" fill="#FF7AB6" fill-opacity=".9"/><rect x="476" y="44" width="92" height="44" rx="4" fill="#B9A6FF" fill-opacity=".9"/><rect x="578" y="44" width="92" height="44" rx="4" fill="#F6C453" fill-opacity=".9"/></g></svg>'},
 {id:'eqx',group:'labs',title:'Equivalent Exposure Meter',desc:'A camera meter simulation: set the scene brightness, lock aperture, shutter or ISO, and watch the camera compensate. Every equivalent exposure, with the depth of field, motion blur and noise trade-offs.',src:'research/equivalent-exposure.html',tag:'Interactive',
  g:'radial-gradient(80% 140% at 100% 100%,#FDE047 0%,transparent 55%),radial-gradient(70% 120% at 0% 0%,#A78BFA 0%,transparent 55%),linear-gradient(120deg,#0F172A,#3B1E7A 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><g transform="translate(120 30)"><line x1="0" y1="40" x2="180" y2="40" stroke="#FFF" stroke-width="2"/>'+(function(){var s='';for(var t=-9;t<=9;t++){var x=90+t*10,m=t%3===0;s+='<line x1="'+x+'" y1="'+(m?26:32)+'" x2="'+x+'" y2="40" stroke="#FFF" stroke-width="'+(m?2.2:1.2)+'"/>';}return s;})()+'<text x="0" y="66" text-anchor="middle" fill="#FFF" style="font:700 12px Inter,sans-serif">−3</text><text x="90" y="66" text-anchor="middle" fill="#FFF" style="font:800 12px Inter,sans-serif">0</text><text x="180" y="66" text-anchor="middle" fill="#FFF" style="font:700 12px Inter,sans-serif">+3</text><path d="M90 44 l-8 13 h16z" fill="#FDE047"/><text x="90" y="8" text-anchor="middle" fill="#FFF" style="font:800 15px Inter,sans-serif">f/16 · 1/125 · ISO 100</text></g></svg>'},
 {id:'sim',group:'labs',title:'Exposure Simulator',desc:'Adjust aperture, shutter speed and ISO and see exposure, depth of field, motion blur and noise change.',src:'research/exposure-simulator.html',tag:'Interactive',
  g:'radial-gradient(80% 120% at 100% 100%,#22D3EE 0%,transparent 55%),linear-gradient(135deg,#1E1B4B,#4338CA 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><g transform="translate(240 66)"><circle r="46" '+W+' stroke-opacity=".9"/><g '+W+'><path d="M9 -45 L28 -3"/><path d="M40 -22 L4 16"/><path d="M36 30 L-8 28"/><path d="M-12 44 L-26 3"/><path d="M-44 14 L-6 -18"/><path d="M-30 -35 L14 -28"/></g><circle r="14" fill="#fff" fill-opacity=".25"/></g><g '+W+' stroke-opacity=".5"><circle cx="110" cy="66" r="18"/><circle cx="110" cy="66" r="6"/></g></svg>'},
 {id:'meter',group:'meters',title:'Metering',desc:'18% gray, metering off white, gray and black cards, reflected vs incident, and metering modes.',src:'research/metering.html',tag:'Interactive',
  g:'radial-gradient(90% 120% at 0% 0%,#A5B4FC 0%,transparent 55%),linear-gradient(135deg,#334155,#475569 45%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><rect x="150" y="34" width="40" height="56" rx="4" fill="#F4F4F2"/><rect x="200" y="34" width="40" height="56" rx="4" fill="#777"/><rect x="250" y="34" width="40" height="56" rx="4" fill="#161616"/><path d="M150 112 A70 70 0 0 1 290 112" '+W+' stroke-opacity=".7"/><path d="M220 112 L244 84" stroke="#F6C453" stroke-width="4" stroke-linecap="round"/><circle cx="220" cy="112" r="5" fill="#F6C453"/></svg>'},
 {id:'density',group:'meters',title:'Density Explorer',desc:'See how transmittance, opacity and density change as a filter gets darker.',src:'research/density-explorer.html',tag:'Interactive',
  g:'radial-gradient(90% 130% at 0% 100%,#60A5FA 0%,transparent 55%),linear-gradient(135deg,#312E81,#6D4AD9 60%,#8B5CF6)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><rect x="20" y="52" width="130" height="28" rx="4" fill="#F6C453"/><g><rect x="150" y="22" width="26" height="88" rx="5" fill="#fff" fill-opacity=".25"/><rect x="186" y="22" width="26" height="88" rx="5" fill="#fff" fill-opacity=".45"/><rect x="222" y="22" width="26" height="88" rx="5" fill="#fff" fill-opacity=".7"/></g><rect x="248" y="61" width="70" height="10" rx="3" fill="#F6C453"/></svg>'},
 {id:'lab',group:'labs',title:'Light Lab',desc:'Tungsten, daylight, fluorescent and LED spectra compared with your eyes: what a photometer measures and why tungsten wastes light as heat.',src:'research/light-lab.html',tag:'Simulation',
  g:'radial-gradient(70% 140% at 100% 100%,#F97316 0%,transparent 55%),radial-gradient(60% 120% at 0% 0%,#22D3EE 0%,transparent 55%),linear-gradient(120deg,#0B1026,#1E1B4B 50%,#4C1D95)',
  art:'<svg viewBox="0 0 640 132" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="rhubSpec" x1="0" x2="1"><stop offset="0" stop-color="#7A4DB8"/><stop offset=".2" stop-color="#3F6CC9"/><stop offset=".45" stop-color="#47A94E"/><stop offset=".62" stop-color="#E9C62B"/><stop offset=".8" stop-color="#EE8F2E"/><stop offset="1" stop-color="#E0473C"/></linearGradient></defs><path d="M150 118 C 230 118 260 20 330 22 C 400 24 420 118 500 118 Z" fill="url(#rhubSpec)" fill-opacity=".9"/><path d="M150 118 C 260 110 380 60 470 40 C 540 26 600 24 640 30" fill="none" stroke="#FFB870" stroke-width="3"/><path d="M180 118 C 250 118 280 16 335 16 C 390 16 420 118 490 118" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="7 5"/><g fill="#fff"><rect x="270" y="30" width="3" height="88" opacity=".9"/><rect x="316" y="10" width="3" height="108"/><rect x="352" y="50" width="3" height="68" opacity=".8"/></g><line x1="140" y1="118" x2="640" y2="118" stroke="#fff" stroke-opacity=".5"/></svg>'},
 {id:'lum',group:'meters',title:'Illuminance vs Luminance',desc:'Light falling onto a subject vs light bouncing off it, and incident vs reflected meters.',src:'research/illuminance-luminance.html',tag:'Diagram',
  g:'radial-gradient(90% 130% at 0% 0%,#FCD34D 0%,transparent 50%),linear-gradient(135deg,#B45309,#DB2777 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><circle cx="150" cy="38" r="20" fill="#FDE68A"/><g '+W+'><path d="M168 50 L214 84"/><path d="M160 58 L204 94"/><path d="M246 84 L292 46"/><path d="M252 96 L300 60"/></g><rect x="208" y="80" width="44" height="40" rx="6" fill="#fff" fill-opacity=".85"/></svg>'},
 {id:'quality',group:'meters',title:'Light Quality',desc:'Visible spectrum, color temperature & CCT, flux vs intensity, CRI, and TM-30 (Rf and Rg).',src:'research/light-quality.html',tag:'Interactive',
  g:'radial-gradient(90% 130% at 100% 100%,#34D399 0%,transparent 50%),linear-gradient(135deg,#0F172A,#3B1E7A 60%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><path d="M60 66 L176 66" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M176 24 L214 104 L138 104 Z" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-width="2.4"/><g stroke-width="7" stroke-linecap="round"><path d="M196 62 L320 34" stroke="#E0473C"/><path d="M196 66 L320 48" stroke="#EE8F2E"/><path d="M196 70 L320 62" stroke="#E9C62B"/><path d="M196 74 L320 76" stroke="#47A94E"/><path d="M196 78 L320 90" stroke="#3F6CC9"/><path d="M196 82 L320 104" stroke="#7A4DB8"/></g></svg>'},
 {id:'checker',group:'labs',title:'Color Checker',desc:'The 24-patch color chart, a light simulator, and a tool to fix your photo’s white balance.',src:'research/color-checker.html',tag:'Tool',
  g:'radial-gradient(90% 130% at 0% 100%,#FB7185 0%,transparent 55%),radial-gradient(80% 120% at 100% 0%,#FBBF24 0%,transparent 55%),linear-gradient(135deg,#1F1B2E,#4C1D95 60%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><rect x="138" y="14" width="172" height="106" rx="8" fill="#1A1A1C"/>'+['#735244','#C29682','#627A9D','#576C43','#8580B1','#67BDAA','#D67E2C','#505BA6','#C15A63','#5E3C6C','#9DBC40','#E0A32E','#383D96','#469449','#AF363C','#E7C71F','#BB5695','#0885A1','#F3F3F2','#C8C8C8','#A0A0A0','#7A7A79','#555555','#343434'].map(function(c,i){return '<rect x="'+(145+(i%6)*27.5)+'" y="'+(21+Math.floor(i/6)*23.5)+'" width="23" height="19" rx="2.5" fill="'+c+'"/>';}).join('')+'</svg>'},
 {id:'data',group:'meters',title:'Data Management',desc:'Metadata, keyword hierarchy, the 3-2-1 rule, JBOD vs RAID, and archive vs backup.',src:'research/data-management.html',tag:'Interactive',
  g:'radial-gradient(90% 130% at 100% 0%,#5EEAD4 0%,transparent 55%),linear-gradient(135deg,#134E4A,#0F766E 45%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><g '+W+'><rect x="170" y="20" width="120" height="26" rx="6"/><rect x="170" y="53" width="120" height="26" rx="6"/><rect x="170" y="86" width="120" height="26" rx="6"/></g><g fill="#5EEAD4"><circle cx="274" cy="33" r="4"/><circle cx="274" cy="66" r="4"/><circle cx="274" cy="99" r="4"/></g><g fill="#fff" fill-opacity=".75"><rect x="70" y="40" width="44" height="54" rx="4"/></g><path d="M100 40 l14 14 h-14z" fill="#fff" fill-opacity=".4"/></svg>'}
];
TOOLS.push(
 {id:'calc',group:'meters',title:'Calculators',desc:'Every course formula in one place, with the setup shown: density, inverse square, mired, lens equation, SNR, crop factor, equivalent exposure, plus a filter-math checker for Excel labs.',src:'research/calculators.html',tag:'Tool',
  g:'radial-gradient(80% 140% at 100% 100%,#FDBA74 0%,transparent 55%),radial-gradient(70% 120% at 0% 0%,#34D399 0%,transparent 55%),linear-gradient(120deg,#0F172A,#1E3A8A 55%,#0E7490)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><rect x="190" y="16" width="90" height="104" rx="12" fill="#fff" fill-opacity=".92"/><rect x="200" y="26" width="70" height="24" rx="5" fill="#1E3A8A"/><text x="264" y="44" text-anchor="end" fill="#FDE047" style="font:800 14px Inter,sans-serif">227</text>'+[0,1,2].map(function(r){return [0,1,2].map(function(c){return '<rect x="'+(200+c*24)+'" y="'+(58+r*20)+'" width="20" height="16" rx="4" fill="'+(c===2&&r===2?'#F97316':'#CBD5E1')+'"/>';}).join('');}).join('')+'<text x="60" y="84" fill="#fff" style="font:900 34px Inter,sans-serif">1/x</text></svg>'},
 {id:'persp',group:'labs',title:'Perspective Lab',desc:'Lab 4: same subject size with three lenses, why the background grows, headshot distortion, a distance planner for Table 1 and a tick-off shot list.',src:'research/perspective-lab.html',tag:'Lab 4',
  g:'radial-gradient(80% 140% at 100% 100%,#A3E635 0%,transparent 55%),radial-gradient(70% 120% at 0% 0%,#38BDF8 0%,transparent 55%),linear-gradient(120deg,#0C4A6E,#0369A1 55%,#6D4AD9)',
  art:'<svg viewBox="0 0 320 132" preserveAspectRatio="xMaxYMid meet"><rect x="230" y="70" width="10" height="44" fill="#7A5230"/><ellipse cx="235" cy="56" rx="34" ry="40" fill="#4ADE80"/><circle cx="178" cy="54" r="14" fill="#fff"/><path d="M156 116 Q156 76 178 74 Q200 76 200 116Z" fill="#fff"/><text x="40" y="84" fill="#fff" style="font:900 30px Inter,sans-serif">f ÷ d</text></svg>'}
);
(function(){var O=['lectures','sim','eqx','imagelab','lenslab','persp','noise','lab','checker','calc','meter','meter2','density','lum','quality','data','eq2','journals'];
 TOOLS.sort(function(a,b){return O.indexOf(a.id)-O.indexOf(b.id);});})();
/* Art direction 2026: redraw every tile diagram in one brand-purple ink set on a light
   lab-notebook card (see research-hub.css). Colors that carry meaning stay real:
   the ColorChecker patches and the light spectra. */
(function(){
 var INK='#3B1A78',MAIN='#7C3AED',MID='#A78BFA',SOFT='#C4B5FD',PALE='#E9DFFF';
 var MAP={
  '#FFF':INK,'#FFFFFF':INK,
  '#FDE047':MAIN,'#FFE066':MAIN,'#F6C453':MAIN,'#FDBA74':MAIN,'#FFB86B':MAIN,'#FFB870':MAIN,'#F97316':MAIN,'#5EEAD4':MAIN,
  '#22D3EE':MID,'#60A5FA':MID,'#38BDF8':MID,'#7FD1E8':SOFT,'#818CF8':MID,'#67E8F9':MID,'#FDE68A':MID,
  '#F472B6':'#C084FC','#FF7AB6':'#C084FC','#F87171':'#D946EF','#B9A6FF':SOFT,
  '#34D399':MID,'#4ADE80':SOFT,'#A3E635':SOFT,'#7A5230':'#6D28D9',
  '#E0473C':SOFT,'#3FA34D':'#8B5CF6','#3F6CC9':'#5B21B6',
  '#1E3A8A':INK,'#3B1E7A':INK,'#15131C':'#2E1065','#1B1426':'#2E1065','#CBD5E1':PALE
 };
 var CHECKER=/^#(735244|C29682|627A9D|576C43|8580B1|67BDAA|D67E2C|505BA6|C15A63|5E3C6C|9DBC40|E0A32E|383D96|469449|AF363C|E7C71F|BB5695|0885A1|F3F3F2|C8C8C8|A0A0A0|7A7A79|555555|343434|1A1A1C)$/i;
 var SPECTRAL={lab:1,quality:1};
 function swap(c,id){
  var u=c.toUpperCase(); if(CHECKER.test(c)) return null;
  if(SPECTRAL[id]&&u!=='#FFF'&&u!=='#FFFFFF'&&u!=='#FFB870') return null;
  return MAP[u]||null;
 }
 TOOLS.forEach(function(t){
  if(!t.art) return;
  var s=t.art;
  /* solid white rectangles are paper (cards, frames, screens): keep them white with a fine lavender edge */
  s=s.replace(/<rect\b([^>]*?)fill="#fff"([^>]*?)(\/?)>/gi,function(m,p1,p2,cl){
   var rest=p1+p2,op=/fill-opacity="([.\d]+)"/.exec(rest);
   if((op&&parseFloat(op[1])<.85)||/\bopacity="/.test(rest.replace(/fill-opacity/g,''))) return m;
   return '<rect'+p1+'fill="ycpaper"'+p2+(/stroke=/.test(rest)?'':' stroke="#C9B8F5" stroke-width="1.5"')+cl+'>';});
  s=s.replace(/(fill|stroke|stop-color)="(#[0-9A-Fa-f]{3,6})"/g,function(m,a,c){
   var n=swap(c,t.id); return n?a+'="'+n+'"':m;});
  s=s.replace(/fill="ycpaper"/g,'fill="#FFFFFF"');
  if(t.id==='calc') s=s.replace(/(<text[^>]*?)fill="#7C3AED"([^>]*>227<)/,'$1fill="#E9DFFF"$2');
  if(t.id==='lab') s=s.replace('fill="url(#rhubSpec)" fill-opacity=".9"','fill="url(#rhubSpec)" fill-opacity=".38"');
  t.art=s;
 });
})();
var grids={
 notes:document.getElementById('rhub-grid-notes'),
 labs:document.getElementById('rhub-grid-labs'),
 meters:document.getElementById('rhub-grid-meters'),
 cards:document.getElementById('rhub-grid-cards'),
 journals:document.getElementById('rhub-grid-journals')
},tiles=[],panels={},openId=null;
TOOLS.forEach(function(t){
 var b=document.createElement('a');b.href=t.src;b.className='rhub-tile';b.style.setProperty('--g',t.g);b.style.textDecoration='none';
 b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','rhub-p-'+t.id);
 b.innerHTML='<div class="rhub-art" aria-hidden="true"><span class="rhub-tag">'+t.tag+'</span>'+t.art+'</div><div class="rhub-body"><div class="rhub-row"><span class="rhub-title">'+t.title+'</span><span class="rhub-go" aria-hidden="true">→</span></div><span class="rhub-desc">'+t.desc+'</span></div>';
 b.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();openId===t.id?close():open(t,b);});
 (grids[t.group]||grids.notes).appendChild(b);tiles.push({t:t,el:b});
});
function rowEnd(el){/* last tile in the same visual row (and same grid) as el */var top=el.offsetTop,last=el;tiles.forEach(function(x){if(x.el.parentNode===el.parentNode&&Math.abs(x.el.offsetTop-top)<4&&x.el.offsetLeft>=last.offsetLeft)last=x.el;});return last;}
function getPanel(t){if(panels[t.id])return panels[t.id];
 var p=document.createElement('div');p.className='rhub-panel';p.id='rhub-p-'+t.id;p.hidden=true;p.setAttribute('role','region');p.setAttribute('aria-label',t.title);p.style.setProperty('--g',t.g);
 p.innerHTML='<div class="rhub-ph"><h3>'+t.title+'</h3><button class="rhub-x" type="button" aria-label="Close '+t.title+'">&times;</button></div>';
 var f=document.createElement('iframe');f.className='rhub-frame';f.title=t.title;f.src=t.src;f.setAttribute('scrolling','no');
 f.addEventListener('load',function(){fit(f);try{var d=f.contentDocument;if(window.ResizeObserver){var ro=new ResizeObserver(function(){fit(f);});ro.observe(d.documentElement);ro.observe(d.body);}d.querySelectorAll('img').forEach(function(im){im.addEventListener('load',function(){fit(f);});});}catch(e){}});
 p.appendChild(f);p.querySelector('.rhub-x').addEventListener('click',close);
 panels[t.id]=p;return p;}
function fit(f){try{var d=f.contentDocument;if(!d||!d.body)return;var h=Math.ceil(d.body.getBoundingClientRect().height+parseFloat(getComputedStyle(d.body).marginTop||0)+parseFloat(getComputedStyle(d.body).marginBottom||0));if(h&&Math.abs(h-(f._h||0))>2){f._h=h;f.style.height=h+'px';}}catch(e){f.style.height='1400px';}}
function place(){if(!openId)return;var t=tiles.filter(function(x){return x.t.id===openId;})[0];var p=panels[openId];rowEnd(t.el).insertAdjacentElement('afterend',p);}
function open(t,b){close(true);Object.keys(panels).forEach(function(k){if(k!==t.id){var q=panels[k];if(q&&q.parentNode)q.parentNode.removeChild(q);delete panels[k];}});openId=t.id;var p=getPanel(t);p.hidden=false;
 tiles.forEach(function(x){var on=x.t.id===t.id;x.el.classList.toggle('is-open',on);x.el.setAttribute('aria-expanded',on?'true':'false');});
 place();var f=p.querySelector('iframe');fit(f);
 requestAnimationFrame(function(){p.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});
 p.querySelector('.rhub-x').focus({preventScroll:true});}
function close(silent){if(!openId)return;var id=openId,p=panels[id];openId=null;if(p)p.hidden=true;
 var tile=null;tiles.forEach(function(x){x.el.classList.remove('is-open');x.el.setAttribute('aria-expanded','false');if(x.t.id===id)tile=x.el;});
 if(!silent&&tile){tile.focus({preventScroll:true});tile.scrollIntoView({behavior:'smooth',block:'nearest'});}}
var rt,lastW=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth===lastW)return;lastW=window.innerWidth;clearTimeout(rt);rt=setTimeout(place,150);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&openId){var a=document.activeElement;var p=panels[openId];if(p&&p.contains(a))close();}});
})();
