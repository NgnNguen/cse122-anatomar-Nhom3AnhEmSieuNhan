/* Sơ đồ SVG học tập. Mỗi hình gồm ba cấu trúc minh họa, chọn được bằng bàn phím. */
window.StudyDiagrams = (function () {
  "use strict";
  const path = (d, fill="none") => `<path d="${d}" fill="${fill}"/>`;
  const ellipse = (x,y,rx,ry,fill="none") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  const rect = (x,y,w,h,r=5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="currentColor" fill-opacity=".16"/>`;
  const fill = (d) => `<path d="${d}" fill="currentColor" fill-opacity=".2"/>`;
  const glyphs = {
    cerebrum: fill("M18 76C4 57 17 34 34 29 41 12 65 14 79 25 98 23 112 39 108 54 119 69 106 88 89 92L69 102 42 92Z")+path("M27 54q15-12 22 0t19-5m-28-18q-5 12 4 18m22-22q-9 16 5 23t15 24m-61-1q17-7 24 8m26-7q14 9 25-2"),
    cerebellum: ellipse(59,69,42,30,"currentColor")+path("M22 55q38 20 74 0M19 66q40 22 80 0M25 79q34 18 68 0M40 92q20 9 39-1"),
    brainstem: fill("M42 18q20-8 33 8l-4 32q20 10 12 29l-17 17-5 34H45l3-37Q24 86 35 65Z")+path("M36 66q19-8 44 5M45 100q10 4 21 0"),
    dorsal: path("M10 73Q38 27 74 52L99 67M10 73q25 36 66 10")+ellipse(56,48,12,9,"currentColor")+rect(91,42,17,61),
    gray: ellipse(59,68,45,49)+fill("M34 40q19 3 25 20 6-17 25-20l-8 27 9 26q-18-4-26-19-8 15-26 19l9-26Z"),
    ventral: rect(89,33,20,71)+path("M89 73q-28 20-49 16L12 111M88 79q-21 25-46 25"),
    sensory: ellipse(26,72,13,18)+path("M39 72h54m-54 0q18-30 43-32m-43 32q18 31 43 32")+ellipse(94,72,10,13,"currentColor"),
    motor: ellipse(27,65,15,15)+path("M42 65h50l15-14m-15 14 15 0m-15 0 15 15")+rect(80,94,29,17),
    autonomic: ellipse(54,70,19,22)+path("M54 48V19m-16 54L12 52m59 21 32-22M54 92v37")+ellipse(12,49,7,10)+ellipse(103,49,7,10),
    glomerulus: ellipse(60,67,42,43)+path("M30 64q9-35 22-9t21-5 20 22q-6 33-20 12T45 89 30 64M19 57H6m97 7h12"),
    tubule: path("M10 43q16-26 30-5t24-5 21 9-15 20-22 13 18 15 30 5-13 22-38 0", "none"),
    henle: path("M32 19v82q0 29 26 29t26-29V19")+path("M22 35h10m52 15h14"),
    ureters: ellipse(23,34,14,20)+ellipse(95,34,14,20)+path("M27 50q12 14 22 59M91 50q-12 14-22 59")+ellipse(59,116,22,15),
    bladder: fill("M22 56q36-21 74 0l-5 29q-7 28-33 30-27-4-35-30Z")+path("M59 114v23M35 58q25 12 48 0"),
    urethra: ellipse(59,44,30,22)+path("M52 64v62m14-62v62M45 78q14 11 29 0M46 94q13 10 27 0"),
    epidermis: rect(9,42,102,21)+path("M10 50q11-8 22 0t22 0 22 0 22 0 14 0"),
    dermis: rect(9,58,102,50)+path("M12 79q14-13 29 0t29 0 31 0M15 96q19-12 36 0t37 0"),
    fat: rect(9,96,102,32)+[20,38,56,74,92,105].map(x=>ellipse(x,112,8,10)).join(""),
    hair: fill("M43 115Q58 81 55 49L69 8Q61 55 72 80q6 25-14 40Z")+path("M45 105q13 14 26-7"),
    sebaceous: [ellipse(48,57,18,13),ellipse(70,49,18,12),ellipse(81,67,16,12),path("M43 75l18 18 16-16")].join(""),
    sweat: path("M59 19v59q-28-4-28 17t25 12q-26-28 0-29t28 25-28 16q-13-9-3-20t22 3"),
    receptor: ellipse(59,77,31,45)+ellipse(59,77,22,34)+ellipse(59,77,12,23)+path("M59 100v33"),
    vessel: path("M9 100q18-40 40-18t34-24 28-17M9 109q18-40 40-18t34-24 28-17"),
    lymphcap: path("M21 112q-12-9-4-23l21-42q9-15 22-8l18 11M29 116q13 9 23-8l25-44q8-13 20-7l13 7")+path("M46 58l12 9-14 4m24 16-12-8 14-3"),
    lymphnode: fill("M22 67Q19 31 55 27q42-2 47 33 1 20-24 32l-15 21Q27 110 22 67Z")+path("M33 65q4-23 27-24t27 19M38 85q20 17 38 0M63 113v19"),
    duct: path("M59 132V32q0-15 20-16h26M59 102L27 79m32-7 32-19M59 48 30 27"),
    spleen: fill("M80 20q34 14 25 52-8 35-40 52-26 4-37-13-8-17 8-31 21-16 22-42 2-20 22-18Z")+path("M45 83q16-8 22-31"),
    thymus: fill("M55 25q-17 7-23 28t5 32 19 28q17-7 24-24 15-21 6-38T62 27Z")+path("M57 29v76M39 48l18 10 21-12M37 74l20 11 23-12"),
    macrophage: fill("M25 53l13-12 12 4 12-19 12 17 22-5-2 20 15 15-13 14 3 20-23-2-13 17-17-12-20 4 1-22-14-12Z")+ellipse(58,76,17,13),
    bcell: ellipse(60,75,42,42)+ellipse(57,73,24,25,"currentColor")+path("M22 47l-8-9m8 9 6-11m-6 11v9m73 31 10 5m-10-5 3-10"),
    tcell: ellipse(60,75,40,40)+ellipse(59,73,25,25)+path("M27 43l-7-11m7 11 8-8m-8 8v9M95 61l12-5m-12 5 8 6"),
    pituitary: fill("M20 52q7-30 39-32 34 0 44 26 5 24-20 37L65 88l-9-13-20-7Z")+path("M60 76v19")+ellipse(60,106,16,12),
    thyroid: fill("M42 33q-17 5-18 28t10 40q12 10 20-8l5-18 5 18q8 18 20 8t12-40-19-28q-12-1-14 25H56q-2-26-14-25Z")+rect(52,52,15,57),
    pancreas: fill("M13 83q9-19 28-24l40-17q18-7 26 5 7 12-8 25L74 85 41 96Q18 104 13 83Z")+path("M23 83q33-12 69-25")+ellipse(55,68,6,5),
    thyroidLobe: ellipse(59,74,27,47,"currentColor")+path("M47 43q-11 29 0 57m13-62q-8 35 2 65"),
    isthmus: rect(23,59,74,27,12)+path("M32 68h57m-57 9h57"),
    hypothalamus: fill("M15 56q0-32 39-35 36-7 49 23 15 29-15 45L65 96l-15-19-21-5Z")+ellipse(56,76,9,7),
    hormone: ellipse(60,75,35,35)+ellipse(60,75,12,12,"currentColor")+path("M60 21v18m0 73v17M14 75h13m65 0h15"),
    receptor: rect(12,90,96,14)+path("M42 90V68l-12-14m12 14 12-14m20 36V68L62 54m12 14 13-14")+ellipse(42,48,9,9)+ellipse(74,48,9,9),
    feedback: path("M18 72q0-42 42-42t42 42-42 42-42-42Z")+path("M38 57l-10 12 15 1M82 87l10-12-15-1"),
    gland: ellipse(60,74,32,39)+[42,58,75].map(x=>ellipse(x,70,6,10)).join("")+path("M60 113v16"),
    kidney: fill("M69 25q-34-8-45 28t5 52q16 20 36 1 9-12-2-25-9-12 7-25 14-17-1-31Z")+path("M65 64q-22 4-17 23t16 14"),
    ureter: path("M31 17q-8 27 12 43t13 55m12-98q-7 25 11 42t9 57"),
    bladder: fill("M21 48q38-18 78 0l-7 38q-5 25-32 27-26-4-33-27Z")+path("M60 113v18"),
    urethra: path("M45 21q15 18 30 0m-24 11v87m18-87v87m-26-53q16 12 24 0"),
    neuron: ellipse(52,68,16,15)+path("M36 66L16 49m20 23L14 87m30-33-9-28m32 42q19 0 29 14l16 5M96 82l11-14m-11 14 13 20")
  };
  const layouts = {
    brain:["cerebrum","cerebellum","brainstem"], reflex:["dorsal","gray","ventral"],
    peripheral:["sensory","motor","autonomic"], nephron:["glomerulus","tubule","henle"],
    urinary:["ureter","bladder","urethra"], skin:["epidermis","dermis","fat"],
    appendages:["hair","sebaceous","sweat"], thermo:["receptor","vessel","sweat"],
    lymph:["lymphcap","lymphnode","duct"], immuneorgans:["lymphnode","spleen","thymus"],
    immune:["macrophage","bcell","tcell"], endocrine:["pituitary","thyroid","pancreas"],
    thyroid:["thyroidLobe","isthmus","thyroidLobe"], feedback:["hypothalamus","gland","thyroid"]
  };
  const lessons = new Map((window.Curriculum?.added || []).map(l=>[l.id,l]));
  const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
  function has(id) { return lessons.has(id); }
  function render(id) {
    const l=lessons.get(id), keys=layouts[l.diagram];
    return `<svg viewBox="0 0 440 200" role="group" aria-label="Sơ đồ minh họa ${esc(l.name)}" class="study-svg">
      ${l.diagramParts.map((p,i)=>`<g class="svg-part" data-part="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}" transform="translate(${i*145+4} 8)" style="color:${p.color}">
        <rect width="136" height="180" rx="14" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".45"/>
        <g transform="translate(8 23)" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none">${glyphs[keys[i]] || glyphs.neuron}</g>
        <circle cx="17" cy="17" r="12" fill="currentColor"/><text x="17" y="21" text-anchor="middle" fill="#101c31" font-size="12" font-weight="700">${i+1}</text>
      </g>`).join("")}
      <text x="220" y="200" text-anchor="middle" fill="#9db0d0" font-size="10">Sơ đồ khái niệm · không theo tỷ lệ</text>
    </svg>`;
  }
  if (window.Diagrams) lessons.forEach(l=>{ window.Diagrams.PARTS_DB[l.id]=l.diagramParts; });
  return {has,render};
})();
