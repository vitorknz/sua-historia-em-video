// Personagens 2D estilo da série (contorno grosso, cabeça grande, olhos expressivos) — window.Chars.svg(who, opts)
(function () {
  const OL = "#1b1424";
  const S = `stroke="${OL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const C = {
    ele: { skin: "#f3c9a6", skinD: "#e0b08c", hair: "#6a4428", hairHi: "#9a6a44", style: "franja", shirt: "#f4f1ec", shirtD: "#d8d2c8", pants: "#34507e", shoes: "#f4f1ec", lash: false, casaco: "#c98a3a", casacoD: "#a46c26" },
    rbl: { skin: "#e4b48e", skinD: "#c89872", hair: "#4a2e1c", hairHi: "#6a4630", style: "bagunca", shirt: "#d8a040", shirtD: "#b8842c", pants: "#3a4a5a", shoes: "#f4f1ec", lash: false },
    sdd: { skin: "#f2cdb0", skinD: "#dab296", hair: "#3a2216", hairHi: "#5a3a26", style: "longo", shirt: "#b89ae0", shirtD: "#9a7cc4", pants: "#4a4a6a", shoes: "#f4f1ec", lash: true },
    vlh: { oculos: true, rugas: true, skin: "#e4b48e", skinD: "#c89872", hair: "#e8e8ec", hairHi: "#ffffff", style: "bagunca", shirt: "#d8a040", shirtD: "#b8842c", pants: "#3a4a5a", shoes: "#f4f1ec", lash: false },
    vla: { rugas: true, skin: "#f2cdb0", skinD: "#dab296", hair: "#ececf2", hairHi: "#ffffff", style: "longo", shirt: "#b89ae0", shirtD: "#9a7cc4", pants: "#4a4a6a", shoes: "#f4f1ec", lash: true },
    sgu: { skin: "#f8dcc6", skinD: "#e2c0a8", hair: "#3a2618", hairHi: "#5a3e2a", style: "franja", shirt: "#4a8ae8", shirtD: "#3a6cc8", pants: "#2a3450", shoes: "#f4f1ec", lash: false },
    otr: { skin: "#e8b890", skinD: "#cc9c74", hair: "#6a2a4a", hairHi: "#8a3e64", style: "coque", shirt: "#2a2a34", shirtD: "#1a1a22", pants: "#5a3a5a", shoes: "#f4f1ec", lash: true },
    sgd: { skin: "#d8a07a", skinD: "#bc8660", hair: "#141010", hairHi: "#2e2622", style: "espetado", shirt: "#d84a4a", shirtD: "#b83a3a", pants: "#2a3450", shoes: "#f4f1ec", lash: false },
    nmd: { skin: "#f8dcc8", skinD: "#e4c2ac", hair: "#1a1214", hairHi: "#3a2a2c", style: "longo", shirt: "#ff8ab8", shirtD: "#e06a98", pants: "#3a4a7a", shoes: "#f4f1ec", lash: true },
    enz: { skin: "#e0ac84", skinD: "#c49068", hair: "#2a1c14", hairHi: "#4a3426", style: "bagunca", shirt: "#2a2a34", shirtD: "#1e1e28", pants: "#4a5a7a", shoes: "#f4f1ec", lash: false },
    lar: { skin: "#f4d0b4", skinD: "#dcb498", hair: "#a8502a", hairHi: "#c86a3e", style: "longo", shirt: "#6ab88a", shirtD: "#4a9a6c", pants: "#3a4a6a", shoes: "#f4f1ec", lash: true },
    lcs: { skin: "#8a5a3a", skinD: "#704628", hair: "#120c0a", hairHi: "#2a201a", style: "raspado", shirt: "#4a4a5a", shirtD: "#3a3a48", pants: "#2a3450", shoes: "#f4f1ec", lash: false },
    maeg: { skin: "#8a5a3a", skinD: "#704628", hair: "#2a1e18", hairHi: "#4a3a30", style: "coque", shirt: "#6ac8b0", shirtD: "#4aa890", pants: "#6ac8b0", shoes: "#f4f1ec", lash: true, vestido: true },
    rfe: { skin: "#e8b48c", skinD: "#cc9870", hair: "#1e1612", hairHi: "#3a2c22", style: "franja", shirt: "#8a9ab8", shirtD: "#6c7c9a", pants: "#3a3a44", shoes: "#f4f1ec", lash: false },
    bie: { skin: "#a86e4a", skinD: "#8c5a3a", hair: "#140e0c", hairHi: "#2e2420", style: "chanel", shirt: "#ffc83a", shirtD: "#e0a820", pants: "#4a5a8a", shoes: "#f4f1ec", lash: true },
    dvj: { skin: "#c68a5e", skinD: "#a8714a", hair: "#2a1a12", hairHi: "#4a3022", style: "bagunca", shirt: "#3f9a5a", shirtD: "#2f7a46", pants: "#2e3a5a", shoes: "#f4f1ec", lash: false },
    nnj: { skin: "#f2cfae", skinD: "#dab392", hair: "#6a3a1e", hairHi: "#8a5230", style: "longo", shirt: "#f07a5a", shirtD: "#d06044", pants: "#f07a5a", shoes: "#f4f1ec", lash: true, vestido: true },
    tom: { skin: "#d9a27a", skinD: "#bf8a62", hair: "#3a2418", hairHi: "#5a3a28", style: "espetado", shirt: "#2a7ad8", shirtD: "#1e62b4", pants: "#2a2a34", shoes: "#f4f1ec", lash: false },
    lia: { skin: "#f0c8a8", skinD: "#d8ae8c", hair: "#2a1a14", hairHi: "#4a3226", style: "longo", shirt: "#b88ae8", shirtD: "#9a6ccc", pants: "#b88ae8", shoes: "#f4f1ec", lash: true, vestido: true },
    tomv: { skin: "#d9a27a", skinD: "#bf8a62", hair: "#e0e0e6", hairHi: "#ffffff", style: "espetado", shirt: "#2a7ad8", shirtD: "#1e62b4", pants: "#4a4a58", shoes: "#5a3a2a", lash: false, oculos: true, rugas: true },
    liav: { skin: "#f0c8a8", skinD: "#d8ae8c", hair: "#e6e6ee", hairHi: "#ffffff", style: "coque", shirt: "#b88ae8", shirtD: "#9a6ccc", pants: "#b88ae8", shoes: "#f4f1ec", lash: true, vestido: true, rugas: true },
    kyan: { skin: "#8a5a3c", skinD: "#744a30", hair: "#141010", hairHi: "#2e2420", style: "raspado", shirt: "#f4f1ec", shirtD: "#d8d4cc", pants: "#2a3a5a", shoes: "#1b1424", lash: false, bone: true },
    gata: { skin: "#c8906a", skinD: "#b07a56", hair: "#2a1810", hairHi: "#5a3a28", style: "longo", shirt: "#ffc83a", shirtD: "#e8aa20", pants: "#ffc83a", shoes: "#f4f1ec", lash: true, vestido: true },
    ari: { skin: "#d9a27a", skinD: "#bf8a62", hair: "#2a1c14", hairHi: "#4a3426", style: "bagunca", shirt: "#2a2a3a", shirtD: "#1a1a28", pants: "#3a4a6a", shoes: "#f4f1ec", lash: false },
    luna: { skin: "#f0c8a8", skinD: "#d8ae8c", hair: "#5a2a1a", hairHi: "#8a4a32", style: "longo", shirt: "#e84a7a", shirtD: "#c83a64", pants: "#e84a7a", shoes: "#f4f1ec", lash: true, vestido: true },
    dudu2: { skin: "#a86a44", skinD: "#8e5636", hair: "#141010", hairHi: "#2e2420", style: "espetado", shirt: "#e83a3a", shirtD: "#c42a2a", pants: "#2a2a34", shoes: "#f4f1ec", lash: false },
    mari: { skin: "#7a4e34", skinD: "#653e28", hair: "#1a1210", hairHi: "#3a2a24", style: "coque", shirt: "#5ac8f0", shirtD: "#3aa8d0", pants: "#7a4e34", shoes: "#f4f1ec", lash: true, vestido: true },
    kris: { skin: "#9a6440", skinD: "#80522f", hair: "#141010", hairHi: "#2e2420", style: "raspado", shirt: "#1b1b24", shirtD: "#111118", pants: "#6a6a78", shoes: "#f4f1ec", lash: false },
    bela: { skin: "#f0c8a8", skinD: "#dcb090", hair: "#c87a3a", hairHi: "#f0a860", style: "longo", shirt: "#ffb020", shirtD: "#e09010", pants: "#f0c8a8", shoes: "#f4f1ec", lash: true, vestido: true },
    leo: { adulto: true, skin: "#f1c6a0", skinD: "#dcae88", hair: "#8a6a3a", hairHi: "#b8955a", style: "ondulado", shirt: "#f2efe8", shirtD: "#d6d0c4", pants: "#3a3f4e", shoes: "#c84a3a", lash: false, casaco: "#5b7fb8", casacoD: "#3f6296" },
    leo18: { mochila: true, skin: "#f1c6a0", skinD: "#dcae88", hair: "#8a6a3a", hairHi: "#b8955a", style: "ondulado", shirt: "#d8443a", shirtD: "#b0342c", pants: "#4a5a7a", shoes: "#f4f1ec", lash: false },
    ant: { bigode: true, skin: "#d9a07a", skinD: "#c48a64", hair: "#2a1c18", hairHi: "#4a3a34", style: "ondulado", shirt: "#e0a830", shirtD: "#b88820", pants: "#6a4a30", shoes: "#3a2418", lash: false },
    lu: { skin: "#f2c8a8", skinD: "#e0b090", hair: "#6a3420", hairHi: "#9a5a3a", style: "longo", shirt: "#e86a7a", shirtD: "#c8505e", pants: "#f2c8a8", shoes: "#f4f1ec", lash: true, vestido: true },
    vo: { bigode: true, oculos: true, skin: "#d9a07a", skinD: "#c48a64", hair: "#d8d8dc", hairHi: "#ffffff", style: "careca", shirt: "#7a9ac8", shirtD: "#5a7aa8", pants: "#6a6a72", shoes: "#3a2418", lash: false, rugas: true },
    via: { oculos: true, skin: "#f2c8a8", skinD: "#e0b090", hair: "#e4e4ea", hairHi: "#ffffff", style: "coque", shirt: "#b87ac8", shirtD: "#9a5aaa", pants: "#f2c8a8", shoes: "#f4f1ec", lash: true, vestido: true, rugas: true },
    caio: { adulto: true, skin: "#a8724e", skinD: "#8e5c3c", hair: "#1c1414", hairHi: "#3a2c2c", style: "bagunca", shirt: "#2f3a4e", shirtD: "#1e2838", pants: "#3a4a6a", shoes: "#f4f1ec", lash: false },
    davi: { adulto: true, bone: "#d8443a", skin: "#f2c6a0", skinD: "#dcae88", hair: "#c8783a", hairHi: "#e89a5a", style: "franja", shirt: "#f2efe8", shirtD: "#d6d0c4", pants: "#5a6a7a", shoes: "#d8443a", lash: false, casaco: "#3a7a5a", casacoD: "#2a5a42" },
    caiok: { skin: "#a8724e", skinD: "#8e5c3c", hair: "#1c1414", hairHi: "#3a2c2c", style: "bagunca", shirt: "#ffd23f", shirtD: "#d8aa20", pants: "#3a6ad0", shoes: "#f4f1ec", lash: false },
    davik: { bone: "#d8443a", skin: "#f2c6a0", skinD: "#dcae88", hair: "#c8783a", hairHi: "#e89a5a", style: "franja", shirt: "#3a9a6a", shirtD: "#2a7a50", pants: "#5a6a7a", shoes: "#d8443a", lash: false },
    flor: { skin: "#7a4a32", skinD: "#643a26", hair: "#1a1210", hairHi: "#3a2a24", style: "raspado", shirt: "#8fc8e8", shirtD: "#6aa8cc", pants: "#e8d8b0", shoes: "#f4f1ec", lash: false },
    sonho: { skin: "#c8906a", skinD: "#b07a56", hair: "#3a2018", hairHi: "#6a4030", style: "cacheado", shirt: "#c8a0e8", shirtD: "#a880cc", pants: "#c8906a", shoes: "#f4f1ec", lash: true, vestido: true, florCabelo: true },
    velho: { oculos: true, rugas: true, skin: "#7a4a32", skinD: "#5e3824", hair: "#e8e8ec", hairHi: "#ffffff", style: "raspado", shirt: "#c8d8e8", shirtD: "#a8b8cc", pants: "#7a8090", shoes: "#5a3a2a", lash: false },
    velha: { rugas: true, skin: "#c8906a", skinD: "#a87656", hair: "#ececf2", hairHi: "#ffffff", style: "cacheado", shirt: "#c8a0e8", shirtD: "#a880cc", pants: "#c8906a", shoes: "#f4f1ec", lash: true, vestido: true, florCabelo: true },
    bia: { skin: "#c8906a", skinD: "#b07a56", hair: "#2a1610", hairHi: "#5a3424", style: "cacheado", shirt: "#ffd23f", shirtD: "#e0b020", pants: "#c8906a", shoes: "#f4f1ec", lash: true, vestido: true },
    kev: { skin: "#7a4a2e", skinD: "#653b23", hair: "#1a1210", hairHi: "#3a2a24", style: "raspado", bone: true, shirt: "#2a6ae8", shirtD: "#1e52b8", pants: "#1e1e26", shoes: "#f4f1ec", lash: false },
    dama: { skin: "#f4d0b4", skinD: "#e4b898", hair: "#e8c070", hairHi: "#fff0b0", style: "longo", shirt: "#f08ab0", shirtD: "#d06a94", pants: "#f4d0b4", shoes: "#f4f1ec", lash: true, vestido: true },
    leo: { skin: "#8a5a3a", skinD: "#744a2e", hair: "#141010", hairHi: "#2e2420", style: "raspado", bone: true, shirt: "#f4f1ec", shirtD: "#d8d4ce", pants: "#2a3a6a", shoes: "#1b1424", lash: false },
    nina: { skin: "#e8b890", skinD: "#d4a078", hair: "#1a1218", hairHi: "#3a2a38", style: "longo", shirt: "#7a3ae8", shirtD: "#5e28c0", pants: "#e8b890", shoes: "#1b1424", lash: true, vestido: true },
    rap: { skin: "#6e4428", skinD: "#5a3620", hair: "#141010", hairHi: "#2e2420", style: "raspado", bigode: true, shirt: "#2a9a6a", shirtD: "#1e7a52", pants: "#2a2a34", shoes: "#f4f1ec", lash: false },
    lua: { skin: "#c88a60", skinD: "#b07448", hair: "#2a1810", hairHi: "#5a3a28", style: "cacheado", shirt: "#e8344a", shirtD: "#c4263a", pants: "#c88a60", shoes: "#f4f1ec", lash: true, vestido: true },
    miq: { skin: "#b07850", skinD: "#96623e", hair: "#1a1210", hairHi: "#3a2a24", style: "raspado", shirt: "#8a1e3a", shirtD: "#6e162e", pants: "#22222c", shoes: "#f4f1ec", lash: false },
  sol: { skin: "#d9a07a", skinD: "#c48862", hair: "#3a2218", hairHi: "#6a4030", style: "ondulado", shirt: "#ffc83a", shirtD: "#e0a820", pants: "#d9a07a", shoes: "#f4f1ec", lash: true, vestido: true },
  pele: { skin: "#4e2c1c", skinD: "#3e2214", hair: "#141010", hairHi: "#3a3030", style: "raspado", bigode: true, shirt: "#f4f1ec", shirtD: "#d8d2c8", pants: "#2a2a34", shoes: "#f4f1ec", lash: false },
    mina: { skin: "#c88a62", skinD: "#b07450", hair: "#2a1610", hairHi: "#5a3424", style: "longo", shirt: "#e8b84a", shirtD: "#c8983a", pants: "#3a4a6a", shoes: "#f4f1ec", lash: true },
    dudu: { bigode: true, skin: "#5e3622", skinD: "#4a2a1a", hair: "#141010", hairHi: "#3a3030", style: "raspado", shirt: "#e84a4a", shirtD: "#c03434", pants: "#2e3a58", shoes: "#f4f1ec", lash: false },
    linda: { skin: "#8a5236", skinD: "#724228", hair: "#1e1210", hairHi: "#4a2e24", style: "cacheado", shirt: "#f4f1ec", shirtD: "#d8d2c8", pants: "#3a5a9a", shoes: "#f4f1ec", lash: true },
    rapaz: { skin: "#b07a52", skinD: "#966442", hair: "#1e1410", hairHi: "#3e2a20", style: "bagunca", shirt: "#7a8494", shirtD: "#5e6878", pants: "#2a2c38", shoes: "#f4f1ec", lash: false },
    moca: { skin: "#f0c8a8", skinD: "#dcb090", hair: "#7a2a3a", hairHi: "#b04a5a", style: "longo", shirt: "#8a3ad0", shirtD: "#6a24aa", pants: "#f0c8a8", shoes: "#1e1a24", lash: true, vestido: true },
    ze: { skin: "#6e4028", skinD: "#58321e", hair: "#141010", hairHi: "#3a3030", style: "raspado", shirt: "#1e1e26", shirtD: "#0e0e14", pants: "#5a6a80", shoes: "#f4f1ec", lash: false, bone: true },
    noite: { skin: "#7a4a2e", skinD: "#653b23", hair: "#3fd16b", hairHi: "#8af0a8", style: "raspado", shirt: "#f7f5f0", shirtD: "#d9d4cc", pants: "#34507e", shoes: "#f4f1ec", lash: false },
    dia: { skin: "#a8724e", skinD: "#8e5c3c", hair: "#1a1210", hairHi: "#3a2a24", style: "longo", shirt: "#8ad0d0", shirtD: "#6ab0b0", pants: "#8ad0d0", shoes: "#f4f1ec", lash: true },
    ela: { skin: "#f6d8c0", skinD: "#e6c0a4", hair: "#1c1418", hairHi: "#3a3040", style: "chanel", shirt: "#8ab4e8", shirtD: "#6a94c8", pants: "#2e2b3a", shoes: "#f4f1ec", lash: true },
  };
  function face(e, lash, k) {
    k = k || 1;
    let s = "";
    const E = [[78, 108], [122, 108]];
    if (e === "feliz") E.forEach(([x, y]) => (s += `<path d="M${x - 12} ${y + 3} Q${x} ${y - 12} ${x + 12} ${y + 3}" fill="none" ${S}/>`));
    else if (e === "dormindo") E.forEach(([x, y]) => (s += `<path d="M${x - 11} ${y} Q${x} ${y + 9} ${x + 11} ${y}" fill="none" ${S}/>`));
    else {
      const big = e === "chorando" || e === "surpresa" ? 1.15 : 1, py = e === "triste" || e === "chorando" ? 4 : 2;
      E.forEach(([x, y]) => {
        s += `<ellipse cx="${x}" cy="${y}" rx="${13 * big * k}" ry="${15 * big * k}" fill="#fff" ${S}/><circle cx="${x + 1}" cy="${y + py}" r="${8.5 * big * k}" fill="${OL}"/><circle cx="${x + 4 * k}" cy="${y + py - 4 * k}" r="${3.2 * k}" fill="#fff"/>`;
        if (e === "chorando") s += `<path d="M${x - 11} ${y + 9} Q${x} ${y + 17} ${x + 11} ${y + 9}" fill="none" stroke="#7fc8ff" stroke-width="4" stroke-linecap="round"/>`;
      });
      if (lash) s += `<path d="M64 100 L58 94 M136 100 L142 94" ${S} fill="none"/>`;
    }
    const br = { normal: "M68 86 L88 84 M112 84 L132 86", feliz: "M68 86 Q78 80 88 84 M112 84 Q122 80 132 86", triste: "M66 88 L88 80 M112 80 L134 88", chorando: "M66 88 L88 78 M112 78 L134 88", surpresa: "M68 80 Q78 74 88 78 M112 78 Q122 74 132 80", dormindo: "M68 90 L88 88 M112 88 L132 90", serio: "M68 84 L88 88 M112 88 L132 84" }[e];
    s += `<path d="${br}" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`;
    s += {
      normal: `<path d="M90 136 Q100 143 110 136" fill="none" ${S}/>`,
      serio: `<path d="M90 138 H110" fill="none" ${S}/>`,
      feliz: `<path d="M82 127 Q100 156 118 127 Z" fill="#6b1f2a" ${S}/><path d="M91 141 Q100 136 109 141 Q100 149 91 141Z" fill="#ff7a8a"/>`,
      triste: `<path d="M88 141 Q100 131 112 141" fill="none" ${S}/>`,
      chorando: `<path d="M86 142 Q92 132 100 138 Q108 132 114 142" fill="none" ${S}/>`,
      surpresa: `<ellipse cx="100" cy="138" rx="7" ry="9" fill="#6b1f2a" ${S}/>`,
      dormindo: `<path d="M93 137 Q100 141 107 137" fill="none" ${S}/>`,
    }[e];
    s += `<ellipse cx="62" cy="126" rx="10" ry="6" fill="#ff7a8a" opacity=".35"/><ellipse cx="138" cy="126" rx="10" ry="6" fill="#ff7a8a" opacity=".35"/>`;
    if (e === "chorando") s += `<path d="M66 118 Q62 136 66 156 M134 118 Q138 136 134 156" fill="none" stroke="#7fc8ff" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
    if (e === "triste") s += `<path d="M140 122 Q146 132 140 138 Q134 132 140 122Z" fill="#7fc8ff" stroke="${OL}" stroke-width="3"/>`;
    return s;
  }
  function svg(who, o = {}) {
    const c = Object.assign({}, C[who], o), e = o.expr || "normal";
    const coat = o.semCasaco ? null : c.casaco ? [c.casaco, c.casacoD] : o.comCasaco ? ["#c98a3a", "#a46c26"] : null;
    let s = `<svg viewBox="0 0 200 360" xmlns="http://www.w3.org/2000/svg" overflow="visible">`;
    s += `<ellipse cx="100" cy="352" rx="62" ry="8" fill="#000" opacity=".22"/>`;
    if (c.style === "longo") s += `<path d="M34 104 C28 40 66 26 100 26 C134 26 172 40 166 104 L172 236 Q150 248 140 232 L150 96 L52 96 L60 232 Q50 248 28 236 Z" fill="${c.hair}" ${S}/>`;
    if (c.style === "coque") s += `<circle cx="100" cy="30" r="26" fill="${c.hair}" ${S}/>`;
    if (c.style === "cacheado") { [[44,70,30],[34,110,28],[40,150,26],[156,70,30],[166,110,28],[160,150,26],[70,36,30],[100,26,32],[130,36,30]].forEach(([x,y,r]) => { s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.hair}" ${S}/>`; }); }
    if (c.style === "chanel") s += `<path d="M34 104 C28 40 66 26 100 26 C134 26 172 40 166 104 L170 168 Q156 176 148 166 L150 96 L52 96 L52 166 Q44 176 30 168 Z" fill="${c.hair}" ${S}/>`;
    if (!o.noLegs) {
      s += `<rect x="62" y="244" width="36" height="88" rx="8" fill="${c.pants}" ${S}/><rect x="102" y="244" width="36" height="88" rx="8" fill="${c.pants}" ${S}/>`;
      s += `<rect x="52" y="322" width="48" height="24" rx="11" fill="${c.shoes}" ${S}/><rect x="100" y="322" width="48" height="24" rx="11" fill="${c.shoes}" ${S}/>`;
    }
    const arm = (x, rot, col) => `<g transform="rotate(${rot} ${x + 13} 168)"><rect x="${x + 3}" y="196" width="20" height="54" rx="10" fill="${c.skin}" ${S}/><circle cx="${x + 13}" cy="254" r="12" fill="${c.skin}" ${S}/><rect x="${x}" y="162" width="26" height="${coat ? 78 : 46}" rx="11" fill="${col}" ${S}/></g>`;
    const sl = coat ? coat[0] : c.shirt;
    if (!o.semBracos) s += arm(30, o.armL || 0, sl) + arm(144, -(o.armR || 0), sl);
    s += `<rect x="94" y="140" width="12" height="22" fill="${c.skinD}"/>`;
    s += `<rect x="56" y="156" width="88" height="98" rx="18" fill="${c.shirt}" ${S}/>`;
    if (c.vestido) s += `<path d="M58 230 L142 230 L160 300 Q100 312 40 300 Z" fill="${c.shirt}" ${S}/><path d="M60 290 Q100 300 140 290" fill="none" stroke="${c.shirtD}" stroke-width="5"/>`;
    if (c.colete) s += `<path d="M58 160 L86 158 L92 250 L58 250 Z M142 160 L114 158 L108 250 L142 250 Z" fill="#ff8a1a" ${S}/><path d="M60 214 L90 214 M110 214 L140 214" stroke="#e8f0f0" stroke-width="9"/>`;
    s += `<path d="M86 158 Q100 172 114 158" fill="none" stroke="${c.shirtD}" stroke-width="5" stroke-linecap="round"/>`;
    if (c.mochila) s += `<path d="M70 160 L74 250 M130 160 L126 250" stroke="#2c6e5a" stroke-width="12" stroke-linecap="round"/><path d="M70 160 L74 250 M130 160 L126 250" stroke="${OL}" stroke-width="3" fill="none" opacity=".5"/><rect x="40" y="170" width="18" height="70" rx="8" fill="#3a8a70" stroke="${OL}" stroke-width="4"/><rect x="142" y="170" width="18" height="70" rx="8" fill="#3a8a70" stroke="${OL}" stroke-width="4"/>`;
    if (coat) {
      s += `<path d="M58 160 Q56 150 74 152 L92 162 L88 290 L56 290 Z" fill="${coat[0]}" ${S}/><path d="M142 160 Q144 150 126 152 L108 162 L112 290 L144 290 Z" fill="${coat[0]}" ${S}/>`;
      s += `<path d="M74 152 L92 196 L76 200 Z M126 152 L108 196 L124 200 Z" fill="${coat[1]}" ${S} stroke-width="3"/><circle cx="82" cy="228" r="3.5" fill="${OL}"/><circle cx="82" cy="252" r="3.5" fill="${OL}"/><rect x="62" y="240" width="18" height="12" rx="3" fill="${coat[1]}"/>`;
    }
    s += `<ellipse cx="100" cy="98" rx="62" ry="58" fill="${c.skin}" ${S}/>`;
    if (c.style === "espetado" || c.style === "franja" || c.style === "bagunca" || c.style === "ondulado") {
      s += `<circle cx="38" cy="106" r="12" fill="${c.skin}" ${S}/><circle cx="162" cy="106" r="12" fill="${c.skin}" ${S}/><ellipse cx="100" cy="98" rx="60" ry="56" fill="${c.skin}"/>`;
      if (c.style === "ondulado") {
        s += `<path d="M38 112 C26 86 30 50 58 36 C74 22 100 18 122 24 C150 30 172 52 166 88 C168 98 166 106 162 112 C158 100 154 92 146 86 Q140 96 128 90 Q122 78 110 86 Q102 74 92 84 Q80 74 70 86 Q58 80 50 92 Q42 98 38 112 Z" fill="${c.hair}" ${S}/>`;
        s += `<path d="M62 50 Q74 40 88 44 M96 36 Q112 30 126 38 M134 48 Q146 54 150 66" fill="none" stroke="${c.hairHi}" stroke-width="5" stroke-linecap="round"/>`;
        s += `<path d="M150 70 Q160 60 156 48" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`;
      } else if (c.style === "bagunca") {
        s += `<path d="M40 104 C30 74 40 44 66 34 C78 22 104 20 120 28 C146 30 168 52 162 104 C156 88 150 78 144 72 Q138 80 126 76 Q118 62 106 74 Q94 62 82 76 Q70 66 58 80 Q48 84 40 104 Z" fill="${c.hair}" ${S}/>`;
        s += `<path d="M92 26 Q100 12 114 14 Q106 20 108 28" fill="${c.hair}" ${S}/>`;
        s += `<path d="M62 52 Q80 38 102 40" fill="none" stroke="${c.hairHi}" stroke-width="5" stroke-linecap="round"/><path d="M122 46 Q138 50 148 62" fill="none" stroke="${c.hairHi}" stroke-width="4" stroke-linecap="round"/>`;
      } else {
        s += `<path d="M40 106 C30 60 60 30 102 30 C144 30 170 60 160 106 C156 88 150 78 144 72 C128 80 106 82 84 76 C98 72 106 64 108 56 C94 70 72 76 54 76 C46 84 42 94 40 106 Z" fill="${c.hair}" ${S}/>`;
        s += `<path d="M64 52 Q84 38 108 40" fill="none" stroke="${c.hairHi}" stroke-width="5" stroke-linecap="round"/><path d="M124 46 Q140 52 148 64" fill="none" stroke="${c.hairHi}" stroke-width="4" stroke-linecap="round"/>`;
      }
    } else if (c.style === "raspado") {
      s += `<path d="M42 96 C40 52 70 38 100 38 C130 38 160 52 158 96 Q150 74 100 70 Q50 74 42 96 Z" fill="${c.hair}" ${S}/>`;
      s += `<g fill="${c.hairHi}">` + [[70,54],[90,48],[110,48],[130,54],[80,62],[100,58],[120,62],[60,66],[140,66]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join("") + `</g>`;
    } else if (c.style === "cacheado") {
      s += `<path d="M44 92 C46 56 70 44 100 44 C130 44 154 56 156 92 Q146 70 124 66 Q112 78 100 70 Q88 78 76 66 Q54 70 44 92 Z" fill="${c.hair}" ${S}/>`;
      if (c.florCabelo) s += [0,72,144,216,288].map((a) => `<circle cx="${148 + Math.cos(a*Math.PI/180)*10}" cy="${58 + Math.sin(a*Math.PI/180)*10}" r="9" fill="#ffd23f" stroke="${OL}" stroke-width="3"/>`).join("") + `<circle cx="148" cy="58" r="6" fill="#ff8a3a" stroke="${OL}" stroke-width="3"/>`;
    } else if (c.style === "careca") {
      s += `<path d="M40 112 C36 86 44 70 56 64 L60 96 Q50 100 40 112 Z M160 112 C164 86 156 70 144 64 L140 96 Q150 100 160 112 Z" fill="${c.hair}" ${S}/>`;
      s += `<path d="M76 46 Q100 38 124 46" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>`;
    } else if (c.style === "longo" || c.style === "coque") {
      s += `<path d="M40 100 C40 50 70 34 100 34 C130 34 160 50 160 100 Q150 76 126 70 Q110 84 84 80 Q60 80 40 100 Z" fill="${c.hair}" ${S}/>`;
      s += `<path d="M58 60 Q78 44 102 44" fill="none" stroke="${c.hairHi}" stroke-width="6" stroke-linecap="round"/>`;
    } else {
      s += `<path d="M42 90 C44 46 70 34 100 34 C130 34 156 46 158 90 Q130 76 100 78 Q70 76 42 90 Z" fill="${c.hair}" ${S}/>`;
      s += `<path d="M58 58 Q80 44 106 46" fill="none" stroke="${c.hairHi}" stroke-width="6" stroke-linecap="round"/>`;
    }
    if (c.adulto) {
      s += `<path d="M44 108 Q48 150 100 158 Q152 150 156 108 Q150 136 124 142 Q112 130 100 133 Q88 130 76 142 Q50 136 44 108Z" fill="${c.hair}" opacity=".5"/>`;
      s += `<path d="M82 129 Q100 121 118 129 Q100 135 82 129Z" fill="${c.hair}" opacity=".85"/>`;
      s += `<path d="M86 152 Q100 158 114 152" fill="none" stroke="${c.hair}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
    }
    if (c.bone) s += `<path d="M40 100 Q42 84 54 78 L58 98 Z M160 100 Q158 84 146 78 L142 98 Z" fill="${c.hair}" ${S}/><path d="M44 78 C46 36 72 24 100 24 C128 24 154 36 156 78 Z" fill="${c.bone}" ${S}/><path d="M100 78 Q150 70 184 84 Q168 94 140 90 Q120 86 100 86 Z" fill="${c.bone}" ${S}/><circle cx="100" cy="28" r="7" fill="${c.bone}" ${S}/><path d="M64 48 Q80 38 96 40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>`;
    s += face(e, c.lash, c.adulto || c.rugas ? 0.82 : 1);
    if (c.bigode) s += `<path d="M80 128 Q90 120 100 126 Q110 120 120 128 Q112 134 100 130 Q88 134 80 128Z" fill="${c.style === "careca" ? "#cfcfd6" : c.hair}" stroke="${OL}" stroke-width="3"/>`;
    if (c.rugas) s += `<path d="M56 112 L48 108 M56 118 L48 120 M144 112 L152 108 M144 118 L152 120 M84 72 Q100 68 116 72" fill="none" stroke="${c.skinD}" stroke-width="4" stroke-linecap="round"/>`;
    if (c.oculos) s += `<circle cx="78" cy="108" r="19" fill="rgba(255,255,255,.12)" stroke="${OL}" stroke-width="5"/><circle cx="122" cy="108" r="19" fill="rgba(255,255,255,.12)" stroke="${OL}" stroke-width="5"/><path d="M97 106 Q100 102 103 106 M59 104 L42 98 M141 104 L158 98" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
    return s + `</svg>`;
  }
  window.Chars = { svg };
})();
