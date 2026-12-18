(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CENTER_X = 500;
  const CENTER_Y = 485;

  /**
   * 29 Verified Indian languages & regional dialects in original scripts.
   * Ordered carefully so longer scripts land on spacious outer petals,
   * shorter phrases sit on inner petals, and RTL scripts sit cleanly in the upper arc.
   */
  const TRANSLATIONS = [
    // Whorl 1: 9 large outer guard petals (indices 0..8)
    {
      language: "Telugu",
      nativeName: "తెలుగు",
      script: "Telugu",
      phrase: "నేను నిన్ను ప్రేమిస్తున్నాను",
      romanized: "Nenu ninnu premistunnaanu",
      region: "Andhra Pradesh & Telangana",
      rtl: false,
    },
    {
      language: "Urdu",
      nativeName: "اردو",
      script: "Perso-Arabic",
      phrase: "میں تم سے محبت کرتا ہوں",
      romanized: "Main tumse mohabbat karta hoon",
      region: "Pan-Indian",
      rtl: true,
    },
    {
      language: "Tamil",
      nativeName: "தமிழ்",
      script: "Tamil",
      phrase: "நான் உன்னை காதலிக்கிறேன்",
      romanized: "Naan unnai kaadhalikkiren",
      region: "Tamil Nadu & Puducherry",
      rtl: false,
    },
    {
      language: "Kannada",
      nativeName: "ಕನ್ನಡ",
      script: "Kannada",
      phrase: "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
      romanized: "Naanu ninnannu preetisuttene",
      region: "Karnataka",
      rtl: false,
    },
    {
      language: "Malayalam",
      nativeName: "മലയാളം",
      script: "Malayalam",
      phrase: "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
      romanized: "Njan ninne snehikkunnu",
      region: "Kerala & Lakshadweep",
      rtl: false,
    },
    {
      language: "Tulu",
      nativeName: "ತುಳು",
      script: "Kannada",
      phrase: "ಯಾನ್ ನಿನನ್ ಮೋಕೆ ಮಲ್ಪುವೆ",
      romanized: "Yan ninan moke malpuve",
      region: "Coastal Karnataka & Kasaragod",
      rtl: false,
    },
    {
      language: "Hindi",
      nativeName: "हिन्दी",
      script: "Devanagari",
      phrase: "मैं तुमसे प्यार करता हूँ",
      romanized: "Main tumse pyaar karta hoon",
      region: "Northern & Central India",
      rtl: false,
    },
    {
      language: "Santali",
      nativeName: "ᱥᱟᱱᱛᱟᱲᱤ",
      script: "Ol Chiki",
      phrase: "ᱤᱧ ᱟᱢᱤᱧ ᱫᱩᱞᱟᱹᱲᱟᱢᱟ",
      romanized: "In aming dularama",
      region: "Jharkhand, Odisha & West Bengal",
      rtl: false,
    },
    {
      language: "Sindhi",
      nativeName: "سنڌي",
      script: "Perso-Arabic",
      phrase: "مون کي تو سان پيار آهي",
      romanized: "Moon khe to saan pyaar aahe",
      region: "Sindhi Community (India)",
      rtl: true,
    },

    // Whorl 2: 8 outer-mid petals (indices 9..16)
    {
      language: "Kashmiri",
      nativeName: "کٲشُر",
      script: "Perso-Arabic",
      phrase: "ميا چھ چون لول",
      romanized: "Miya chu chun lol",
      region: "Jammu & Kashmir",
      rtl: true,
    },
    {
      language: "Punjabi",
      nativeName: "ਪੰਜਾਬੀ",
      script: "Gurmukhi",
      phrase: "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",
      romanized: "Main tainu pyaar karda haan",
      region: "Punjab",
      rtl: false,
    },
    {
      language: "Bengali",
      nativeName: "বাংলা",
      script: "Bengali",
      phrase: "আমি তোমাকে ভালোবাসি",
      romanized: "Ami tomake bhalobashi",
      region: "West Bengal & Tripura",
      rtl: false,
    },
    {
      language: "Gujarati",
      nativeName: "ગુજરાતી",
      script: "Gujarati",
      phrase: "હું તને પ્રેમ કરું છું",
      romanized: "Hu tane prem karu chu",
      region: "Gujarat",
      rtl: false,
    },
    {
      language: "Marathi",
      nativeName: "मराठी",
      script: "Devanagari",
      phrase: "माझे तुझ्यावर प्रेम आहे",
      romanized: "Majhe tujhyavar prem aahe",
      region: "Maharashtra",
      rtl: false,
    },
    {
      language: "Bhojpuri",
      nativeName: "भोजपुरी",
      script: "Devanagari",
      phrase: "हम तोहरा से प्यार करीला",
      romanized: "Ham tohra se pyaar karila",
      region: "Bihar & Eastern Uttar Pradesh",
      rtl: false,
    },
    {
      language: "Haryanvi",
      nativeName: "हरियाणवी",
      script: "Devanagari",
      phrase: "मैं तेरे ते प्यार करूँ सूँ",
      romanized: "Main tere te pyaar karun su",
      region: "Haryana",
      rtl: false,
    },
    {
      language: "Maithili",
      nativeName: "मैथिली",
      script: "Devanagari",
      phrase: "हम अहाँ सँ प्रेम करै छी",
      romanized: "Ham ahaan sa prem karai chhi",
      region: "Mithila (Bihar & Jharkhand)",
      rtl: false,
    },

    // Whorl 3: 7 mid-inner petals (indices 17..23)
    {
      language: "Manipuri",
      nativeName: "ꯃꯩꯇꯩꯂꯣꯟ",
      script: "Meetei Mayek",
      phrase: "ꯑꯩꯅꯥ ꯅꯪꯕꯨ ꯅꯨꯡꯁꯤ",
      romanized: "Eina nangbu nungshi",
      region: "Manipur",
      rtl: false,
    },
    {
      language: "Marwari",
      nativeName: "मारवाड़ी",
      script: "Devanagari",
      phrase: "म्हूँ थानै प्यार करूँ हूँ",
      romanized: "Mhun thane pyaar karun hun",
      region: "Rajasthan",
      rtl: false,
    },
    {
      language: "Kumaoni",
      nativeName: "कुमाऊँनी",
      script: "Devanagari",
      phrase: "मैं तुझै प्रेम करनु छुं",
      romanized: "Main tujhai prem karanu chun",
      region: "Uttarakhand (Kumaon)",
      rtl: false,
    },
    {
      language: "Chhattisgarhi",
      nativeName: "छत्तीसगढ़ी",
      script: "Devanagari",
      phrase: "मैं तोला मया करथंव",
      romanized: "Main tola maya karthanv",
      region: "Chhattisgarh",
      rtl: false,
    },
    {
      language: "Bodo",
      nativeName: "बर'",
      script: "Devanagari",
      phrase: "आं नोंखौ मोजां मोनो",
      romanized: "Ang nwngkhou mwjang mwnw",
      region: "Assam (Bodoland)",
      rtl: false,
    },
    {
      language: "Nepali",
      nativeName: "नेपाली",
      script: "Devanagari",
      phrase: "म तिमीलाई माया गर्छु",
      romanized: "Ma timilai maya garchhu",
      region: "Sikkim, Darjeeling & Northeast",
      rtl: false,
    },
    {
      language: "Odia",
      nativeName: "ଓଡ଼ିଆ",
      script: "Odia",
      phrase: "ମୁଁ ତୁମକୁ ଭଲ ପାଏ",
      romanized: "Mu tumaku bhala pae",
      region: "Odisha",
      rtl: false,
    },

    // Whorl 4: 5 inner cupped petals (indices 24..28)
    {
      language: "Assamese",
      nativeName: "অসমীয়া",
      script: "Assamese",
      phrase: "মই তোমাক ভাল পাওঁ",
      romanized: "Moi tumak bhal pao",
      region: "Assam",
      rtl: false,
    },
    {
      language: "Konkani",
      nativeName: "कोंकणी",
      script: "Devanagari",
      phrase: "हांव तुका मोग करता",
      romanized: "Haanv tuka mog karta",
      region: "Goa & Konkan Coast",
      rtl: false,
    },
    {
      language: "Dogri",
      nativeName: "डोगरी",
      script: "Devanagari",
      phrase: "मैं तुगी प्यार करना",
      romanized: "Main tugi pyaar karna",
      region: "Jammu & Himachal",
      rtl: false,
    },
    {
      language: "Kokborok",
      nativeName: "ককবরক",
      script: "Bengali",
      phrase: "আং নন হামজাগো",
      romanized: "Ang nono hamjago",
      region: "Tripura",
      rtl: false,
    },
    {
      language: "Sanskrit",
      nativeName: "संस्कृतम्",
      script: "Devanagari",
      phrase: "त्वयि स्निह्यामि",
      romanized: "Tvayi snihyaami",
      region: "Classical Indian Heritage",
      rtl: false,
    },
  ];

  // Whorl geometry tuned for realistic botanical overlap & clear exposed petal crescents
  const WHORLS = [
    {
      count: 9,
      angleOffset: 0,
      width: 242,
      height: 318,
      endY: -36,
      startY: 132,
      startScaleX: 0.46,
      startScaleY: 0.68,
      textY: 256,
      textSpan: 92,
      textArch: 21,
      fontSize: 13.0,
      baseDelay: 2.0,
      stepDelay: 0.46,
      duration: 4.7,
      gradId: "petalGrad0",
    },
    {
      count: 8,
      angleOffset: 22.5,
      width: 210,
      height: 258,
      endY: -22,
      startY: 108,
      startScaleX: 0.48,
      startScaleY: 0.68,
      textY: 216,
      textSpan: 76,
      textArch: 19,
      fontSize: 12.6,
      baseDelay: 4.6,
      stepDelay: 0.48,
      duration: 4.4,
      gradId: "petalGrad1",
    },
    {
      count: 7,
      angleOffset: 8,
      width: 174,
      height: 198,
      endY: -12,
      startY: 82,
      startScaleX: 0.5,
      startScaleY: 0.7,
      textY: 164,
      textSpan: 62,
      textArch: 15,
      fontSize: 11.4,
      baseDelay: 7.2,
      stepDelay: 0.46,
      duration: 4.0,
      gradId: "petalGrad2",
    },
    {
      count: 5,
      angleOffset: 34,
      width: 138,
      height: 142,
      endY: -4,
      startY: 54,
      startScaleX: 0.52,
      startScaleY: 0.72,
      textY: 114,
      textSpan: 48,
      textArch: 12,
      fontSize: 10.6,
      baseDelay: 9.6,
      stepDelay: 0.48,
      duration: 3.8,
      gradId: "petalGrad3",
    },
  ];

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  /**
   * Generates a realistic asymmetric rose petal contour with subtle upper lip curl.
   */
  function buildPetalPath(w, h, asym) {
    const hw = w / 2;
    const baseW = hw * 0.19;
    const shoulderW = hw * (0.98 + asym * 0.04);
    const leftShoulder = hw * (0.98 - asym * 0.04);
    const lipDip = h * 0.032;
    const curlLift = h * 0.025;

    return [
      `M ${(-baseW).toFixed(1)} 0`,
      `C ${(-hw * 0.56).toFixed(1)} ${(-h * 0.22).toFixed(1)}, ${(-leftShoulder * 1.06).toFixed(1)} ${(-h * 0.58).toFixed(1)}, ${(-leftShoulder * 0.84).toFixed(1)} ${(-h * 0.86).toFixed(1)}`,
      `C ${(-hw * 0.55).toFixed(1)} ${(-h * 1.03 - curlLift).toFixed(1)}, ${(-hw * 0.18).toFixed(1)} ${(-h * 1.02).toFixed(1)}, 0 ${(-h + lipDip).toFixed(1)}`,
      `C ${(hw * 0.18).toFixed(1)} ${(-h * 1.02).toFixed(1)}, ${(hw * 0.55).toFixed(1)} ${(-h * 1.03 - curlLift).toFixed(1)}, ${(shoulderW * 0.84).toFixed(1)} ${(-h * 0.86).toFixed(1)}`,
      `C ${(shoulderW * 1.06).toFixed(1)} ${(-h * 0.58).toFixed(1)}, ${(hw * 0.56).toFixed(1)} ${(-h * 0.22).toFixed(1)}, ${baseW.toFixed(1)} 0`,
      `Q 0 ${(h * 0.04).toFixed(1)} ${(-baseW).toFixed(1)} 0 Z`,
    ].join(" ");
  }

  /**
   * Soft backlit upper lip highlight path for velvet curled edge realism.
   */
  function buildRimPath(w, h, asym) {
    const hw = w / 2;
    const shoulderW = hw * (0.98 + asym * 0.04);
    const leftShoulder = hw * (0.98 - asym * 0.04);
    const lipDip = h * 0.032;
    const curlLift = h * 0.025;

    return [
      `M ${(-leftShoulder * 0.82).toFixed(1)} ${(-h * 0.85).toFixed(1)}`,
      `C ${(-hw * 0.53).toFixed(1)} ${(-h * 1.02 - curlLift).toFixed(1)}, ${(-hw * 0.18).toFixed(1)} ${(-h * 1.01).toFixed(1)}, 0 ${(-h + lipDip + 1.5).toFixed(1)}`,
      `C ${(hw * 0.18).toFixed(1)} ${(-h * 1.01).toFixed(1)}, ${(hw * 0.53).toFixed(1)} ${(-h * 1.02 - curlLift).toFixed(1)}, ${(shoulderW * 0.82).toFixed(1)} ${(-h * 0.85).toFixed(1)}`,
    ].join(" ");
  }

  function buildVeins(w, h) {
    const hw = w / 2;
    return [
      `M 0 ${(-h * 0.12).toFixed(1)} Q ${(-hw * 0.22).toFixed(1)} ${(-h * 0.52).toFixed(1)} ${(-hw * 0.34).toFixed(1)} ${(-h * 0.86).toFixed(1)}`,
      `M 0 ${(-h * 0.10).toFixed(1)} Q ${(hw * 0.02).toFixed(1)} ${(-h * 0.52).toFixed(1)} 0 ${(-h * 0.89).toFixed(1)}`,
      `M 0 ${(-h * 0.12).toFixed(1)} Q ${(hw * 0.22).toFixed(1)} ${(-h * 0.52).toFixed(1)} ${(hw * 0.34).toFixed(1)} ${(-h * 0.86).toFixed(1)}`,
    ];
  }

  function buildDefs(defs) {
    // Velvet crimson gradients from dark chalice shadow to warm scarlet lip
    const gradients = [
      {
        id: "petalGrad0",
        stops: [
          ["0%", "#280109"],
          ["26%", "#6c0519"],
          ["64%", "#a8102c"],
          ["90%", "#ce2442"],
          ["100%", "#e34760"],
        ],
      },
      {
        id: "petalGrad1",
        stops: [
          ["0%", "#210007"],
          ["28%", "#5c0415"],
          ["68%", "#970c26"],
          ["92%", "#be1d39"],
          ["100%", "#d63852"],
        ],
      },
      {
        id: "petalGrad2",
        stops: [
          ["0%", "#190005"],
          ["30%", "#4c0211"],
          ["70%", "#850920"],
          ["92%", "#ae1631"],
          ["100%", "#c82d47"],
        ],
      },
      {
        id: "petalGrad3",
        stops: [
          ["0%", "#130004"],
          ["32%", "#3c010d"],
          ["72%", "#72061b"],
          ["94%", "#99122b"],
          ["100%", "#b4243d"],
        ],
      },
      {
        id: "coreGrad",
        stops: [
          ["0%", "#0e0003"],
          ["38%", "#36010c"],
          ["78%", "#6a0519"],
          ["100%", "#9d152e"],
        ],
      },
    ];

    for (const g of gradients) {
      const lg = createSvgEl("linearGradient", {
        id: g.id,
        x1: "50%",
        y1: "100%",
        x2: "50%",
        y2: "0%",
      });
      for (const [offset, color] of g.stops) {
        lg.appendChild(createSvgEl("stop", { offset, "stop-color": color }));
      }
      defs.appendChild(lg);
    }

    // Backlit rim sheen gradient
    const rimGrad = createSvgEl("linearGradient", {
      id: "rimGlow",
      x1: "0%",
      y1: "50%",
      x2: "100%",
      y2: "50%",
    });
    rimGrad.appendChild(createSvgEl("stop", { offset: "0%", "stop-color": "#ff9dad", "stop-opacity": "0.18" }));
    rimGrad.appendChild(createSvgEl("stop", { offset: "50%", "stop-color": "#ffe2cf", "stop-opacity": "0.52" }));
    rimGrad.appendChild(createSvgEl("stop", { offset: "100%", "stop-color": "#ff9dad", "stop-opacity": "0.18" }));
    defs.appendChild(rimGrad);

    // Stem & leaf gradients
    const stemGrad = createSvgEl("linearGradient", { id: "stemGrad", x1: "0%", y1: "0%", x2: "100%", y2: "0%" });
    stemGrad.appendChild(createSvgEl("stop", { offset: "0%", "stop-color": "#2b4220" }));
    stemGrad.appendChild(createSvgEl("stop", { offset: "45%", "stop-color": "#4f713a" }));
    stemGrad.appendChild(createSvgEl("stop", { offset: "100%", "stop-color": "#263c1d" }));
    defs.appendChild(stemGrad);

    const sepalGrad = createSvgEl("linearGradient", { id: "sepalGrad", x1: "50%", y1: "100%", x2: "50%", y2: "0%" });
    sepalGrad.appendChild(createSvgEl("stop", { offset: "0%", "stop-color": "#2c4620" }));
    sepalGrad.appendChild(createSvgEl("stop", { offset: "65%", "stop-color": "#55793f" }));
    sepalGrad.appendChild(createSvgEl("stop", { offset: "100%", "stop-color": "#739454" }));
    defs.appendChild(sepalGrad);

    // Soft velvet cavity shadow filter
    const filter = createSvgEl("filter", {
      id: "petalDepth",
      x: "-20%",
      y: "-20%",
      width: "140%",
      height: "140%",
    });
    filter.appendChild(
      createSvgEl("feDropShadow", {
        dx: "0",
        dy: "4",
        stdDeviation: "6.5",
        "flood-color": "#1a0005",
        "flood-opacity": "0.42",
      })
    );
    defs.appendChild(filter);

    const cupGlow = createSvgEl("radialGradient", { id: "cupGlow", cx: "50%", cy: "50%", r: "50%" });
    cupGlow.appendChild(createSvgEl("stop", { offset: "0%", "stop-color": "#140004", "stop-opacity": "0.95" }));
    cupGlow.appendChild(createSvgEl("stop", { offset: "70%", "stop-color": "#430210", "stop-opacity": "0.55" }));
    cupGlow.appendChild(createSvgEl("stop", { offset: "100%", "stop-color": "#70061b", "stop-opacity": "0" }));
    defs.appendChild(cupGlow);
  }

  function buildStemAndLeaves(stemLayer) {
    const g = createSvgEl("g", { class: "stem-group" });

    // Graceful slender rose stem
    g.appendChild(
      createSvgEl("path", {
        d: "M 500 548 C 498 660, 506 760, 492 945",
        fill: "none",
        stroke: "url(#stemGrad)",
        "stroke-width": "13",
        "stroke-linecap": "round",
      })
    );

    // Subtle thorns
    g.appendChild(
      createSvgEl("path", {
        d: "M 495 695 Q 478 692 475 704 Q 486 704 495 708 Z",
        fill: "#4a3326",
      })
    );
    g.appendChild(
      createSvgEl("path", {
        d: "M 503 778 Q 521 774 524 786 Q 512 786 502 791 Z",
        fill: "#4a3326",
      })
    );

    // Left botanical rose leaf
    const leftLeaf = createSvgEl("g", { transform: "translate(495, 728) rotate(-32)" });
    leftLeaf.appendChild(
      createSvgEl("path", {
        d: "M 0 0 C -36 -18, -86 -18, -112 -2 C -84 22, -34 24, 0 0 Z",
        fill: "url(#sepalGrad)",
        opacity: "0.9",
      })
    );
    leftLeaf.appendChild(
      createSvgEl("path", {
        d: "M -4 0 Q -54 -2 -102 -2",
        fill: "none",
        stroke: "rgba(210, 232, 180, 0.28)",
        "stroke-width": "1.3",
      })
    );
    g.appendChild(leftLeaf);

    // Right botanical rose leaf
    const rightLeaf = createSvgEl("g", { transform: "translate(502, 772) rotate(28)" });
    rightLeaf.appendChild(
      createSvgEl("path", {
        d: "M 0 0 C 34 -18, 82 -16, 106 -1 C 78 22, 32 22, 0 0 Z",
        fill: "url(#sepalGrad)",
        opacity: "0.88",
      })
    );
    rightLeaf.appendChild(
      createSvgEl("path", {
        d: "M 4 0 Q 52 -2 96 -1",
        fill: "none",
        stroke: "rgba(210, 232, 180, 0.28)",
        "stroke-width": "1.3",
      })
    );
    g.appendChild(rightLeaf);

    // Receptacle cup
    g.appendChild(
      createSvgEl("path", {
        d: "M 476 520 C 476 560, 524 560, 524 520 Q 500 536 476 520 Z",
        fill: "url(#sepalGrad)",
      })
    );

    stemLayer.appendChild(g);
  }

  function buildSepals(roseCrown) {
    const sepalGroup = createSvgEl("g", { class: "sepals-layer" });
    const sepalAngles = [142, 165, 180, 195, 218];
    const startOffsets = [-120, -45, 0, 45, 120];
    const endOffsets = [-28, -14, 0, 14, 28];

    sepalAngles.forEach((angle, idx) => {
      const wrap = createSvgEl("g", {
        transform: `translate(${CENTER_X}, ${CENTER_Y + 26}) rotate(${angle})`,
      });
      const anim = createSvgEl("g", {
        class: "sepal-anim",
        style: `--sepal-start: ${startOffsets[idx]}deg; --sepal-end: ${endOffsets[idx]}deg; --sepal-delay: ${(0.9 + idx * 0.25).toFixed(2)}s;`,
      });
      anim.appendChild(
        createSvgEl("path", {
          d: "M -14 0 C -20 -64, -8 -142, 0 -198 C 8 -142, 20 -64, 14 0 Z",
          fill: "url(#sepalGrad)",
          opacity: "0.92",
        })
      );
      wrap.appendChild(anim);
      sepalGroup.appendChild(wrap);
    });

    roseCrown.appendChild(sepalGroup);
  }

  /**
   * Builds a clean curved SVG path along the upper petal crescent.
   * Bottom-half petals reverse their local horizontal direction so text stays right-side up.
   */
  function buildTextArcPath(span, textY, arch, isBottomHalf) {
    const startX = isBottomHalf ? span : -span;
    const endX = isBottomHalf ? -span : span;
    const yBase = isBottomHalf ? -(textY - 4) : -textY;
    const yPeak = isBottomHalf ? -(textY - 4 + arch) : -(textY + arch);
    return `M ${startX.toFixed(1)} ${yBase.toFixed(1)} Q 0 ${yPeak.toFixed(1)} ${endX.toFixed(1)} ${yBase.toFixed(1)}`;
  }

  function computePetalFontSize(baseSize, item) {
    const len = Array.from(item.phrase).length;
    if (item.script === "Ol Chiki") return +(baseSize * 0.80).toFixed(1);
    if (len >= 25) return +(baseSize * 0.78).toFixed(1);
    if (len >= 21) return +(baseSize * 0.86).toFixed(1);
    return baseSize;
  }

  function buildRosePetals(defs, roseCrown, petalElements) {
    let langIdx = 0;

    WHORLS.forEach((whorl, whorlIdx) => {
      const whorlGroup = createSvgEl("g", {
        class: `whorl whorl-${whorlIdx}`,
        filter: "url(#petalDepth)",
      });

      const stepAngle = 360 / whorl.count;

      for (let i = 0; i < whorl.count; i++) {
        const item = TRANSLATIONS[langIdx];
        const rawAngle = (whorl.angleOffset + i * stepAngle + (i % 2 === 0 ? -2.4 : 2.4)) % 360;
        const normalizedAngle = rawAngle < 0 ? rawAngle + 360 : rawAngle;
        const isBottomHalf = normalizedAngle > 92 && normalizedAngle < 268;
        const asym = ((i % 3) - 1) * 0.45;
        const sizeScale = 1 + (((i + whorlIdx) % 3) - 1) * 0.03;
        const pW = whorl.width * sizeScale;
        const pH = whorl.height * sizeScale;

        const petalSlot = createSvgEl("g", {
          transform: `translate(${CENTER_X}, ${CENTER_Y}) rotate(${normalizedAngle.toFixed(2)})`,
        });

        const startRot = ((i % 2 === 0 ? -1 : 1) * (10 - whorlIdx * 1.5)).toFixed(1);
        const endRot = (((i % 3) - 1) * 1.6).toFixed(1);
        const bloomDelay = whorl.baseDelay + i * whorl.stepDelay;
        const textDelay = bloomDelay + whorl.duration * 0.42;

        const petalAnim = createSvgEl("g", {
          class: "petal-anim petal-group",
          tabindex: "0",
          role: "button",
          "aria-label": `${item.language}: ${item.phrase} (${item.romanized})`,
          "data-lang-idx": String(langIdx),
          style: [
            `--bloom-delay: ${bloomDelay.toFixed(2)}s`,
            `--bloom-dur: ${whorl.duration.toFixed(2)}s`,
            `--start-y: ${whorl.startY}px`,
            `--end-y: ${whorl.endY}px`,
            `--start-sx: ${whorl.startScaleX}`,
            `--start-sy: ${whorl.startScaleY}`,
            `--start-rot: ${startRot}deg`,
            `--end-rot: ${endRot}deg`,
            `--start-op: ${(0.88 + whorlIdx * 0.03).toFixed(2)}`,
          ].join("; "),
        });

        // Main velvety petal body
        petalAnim.appendChild(
          createSvgEl("path", {
            d: buildPetalPath(pW, pH, asym),
            fill: `url(#${whorl.gradId})`,
            stroke: "rgba(38, 2, 10, 0.25)",
            "stroke-width": "0.9",
          })
        );

        // Subtle botanical veins
        for (const veinD of buildVeins(pW, pH)) {
          petalAnim.appendChild(
            createSvgEl("path", {
              d: veinD,
              fill: "none",
              stroke: "rgba(255, 195, 205, 0.085)",
              "stroke-width": "1.1",
            })
          );
        }

        // Backlit curled petal lip
        petalAnim.appendChild(
          createSvgEl("path", {
            d: buildRimPath(pW, pH, asym),
            fill: "none",
            stroke: "url(#rimGlow)",
            "stroke-width": "2.4",
            "stroke-linecap": "round",
          })
        );

        // Curved inscription arc in defs
        const arcId = `petal-arc-${langIdx}`;
        defs.appendChild(
          createSvgEl("path", {
            id: arcId,
            d: buildTextArcPath(whorl.textSpan * sizeScale, whorl.textY * sizeScale, whorl.textArch * sizeScale, isBottomHalf),
          })
        );

        // Inscription text wrapper
        const textWrap = createSvgEl("g", {
          class: "petal-text-wrap",
          style: `--text-delay: ${textDelay.toFixed(2)}s`,
        });

        const textEl = createSvgEl("text", {
          class: `petal-text${item.rtl ? " petal-text--rtl" : ""}`,
          "font-size": computePetalFontSize(whorl.fontSize, item),
        });

        const textPath = createSvgEl("textPath", {
          href: `#${arcId}`,
          startOffset: "50%",
          "text-anchor": "middle",
        });
        textPath.textContent = item.phrase;
        textEl.appendChild(textPath);
        textWrap.appendChild(textEl);
        petalAnim.appendChild(textWrap);

        petalSlot.appendChild(petalAnim);
        whorlGroup.appendChild(petalSlot);
        petalElements.push(petalAnim);

        langIdx++;
      }

      roseCrown.appendChild(whorlGroup);
    });
  }

  function buildRoseCore(roseCrown) {
    const coreGroup = createSvgEl("g", {
      class: "rose-core",
      transform: `translate(${CENTER_X}, ${CENTER_Y})`,
      filter: "url(#petalDepth)",
    });

    // Deep velvet chalice shadow
    coreGroup.appendChild(
      createSvgEl("circle", {
        cx: "0",
        cy: "0",
        r: "82",
        fill: "url(#cupGlow)",
      })
    );

    const coreAngles = [0, 72, 144, 216, 288];
    coreAngles.forEach((angle, idx) => {
      const slot = createSvgEl("g", { transform: `rotate(${angle})` });
      const anim = createSvgEl("g", {
        class: "core-petal-anim",
        style: `--core-delay: ${(9.2 + idx * 0.45).toFixed(2)}s; --core-dur: 5.2s; --core-start-rot: -26deg; --core-end-rot: 8deg;`,
      });
      anim.appendChild(
        createSvgEl("path", {
          d: "M -24 6 C -52 -32, -48 -78, 0 -86 C 48 -78, 52 -32, 24 6 Z",
          fill: "url(#coreGrad)",
          stroke: "rgba(255, 185, 195, 0.22)",
          "stroke-width": "1.2",
        })
      );
      slot.appendChild(anim);
      coreGroup.appendChild(slot);
    });

    // Tight inner spiral swirl heart
    const spiral = createSvgEl("path", {
      d: "M 0 -2 C 12 -14, 28 -4, 22 14 C 14 34, -20 34, -30 12 C -42 -16, -14 -46, 18 -42 C 46 -38, 58 -2, 44 26",
      fill: "none",
      stroke: "rgba(255, 186, 196, 0.32)",
      "stroke-width": "2.2",
      "stroke-linecap": "round",
    });
    coreGroup.appendChild(spiral);

    roseCrown.appendChild(coreGroup);
  }

  function buildLightMotes(container) {
    const motes = [
      { left: "12%", top: "24%", size: 10, dur: 11, delay: 0, dx: 18, dy: -26 },
      { left: "24%", top: "68%", size: 7, dur: 13, delay: 1.5, dx: -14, dy: -20 },
      { left: "78%", top: "20%", size: 11, dur: 12, delay: 0.8, dx: -20, dy: -24 },
      { left: "86%", top: "64%", size: 8, dur: 14, delay: 2.2, dx: 16, dy: -28 },
      { left: "34%", top: "16%", size: 6, dur: 10, delay: 1.1, dx: 12, dy: -16 },
      { left: "66%", top: "82%", size: 9, dur: 15, delay: 0.4, dx: -16, dy: -22 },
      { left: "16%", top: "46%", size: 8, dur: 12, delay: 2.8, dx: 14, dy: -18 },
      { left: "84%", top: "40%", size: 7, dur: 11, delay: 1.9, dx: -12, dy: -24 },
    ];

    motes.forEach((m) => {
      const dot = document.createElement("span");
      dot.className = "mote";
      dot.style.left = m.left;
      dot.style.top = m.top;
      dot.style.width = `${m.size}px`;
      dot.style.height = `${m.size}px`;
      dot.style.setProperty("--mote-dur", `${m.dur}s`);
      dot.style.setProperty("--mote-delay", `${m.delay}s`);
      dot.style.setProperty("--mote-dx", `${m.dx}px`);
      dot.style.setProperty("--mote-dy", `${m.dy}px`);
      container.appendChild(dot);
    });
  }

  function init() {
    const scene = document.getElementById("scene");
    const defs = document.getElementById("roseDefs");
    const stemLayer = document.getElementById("stemLayer");
    const roseCrown = document.getElementById("roseCrown");
    const lightMotes = document.getElementById("lightMotes");
    const tooltip = document.getElementById("petalTooltip");
    const tooltipBadge = document.getElementById("tooltipBadge");
    const tooltipPhrase = document.getElementById("tooltipPhrase");
    const tooltipRoman = document.getElementById("tooltipRoman");
    const replayBtn = document.getElementById("replayBtn");
    const listBtn = document.getElementById("listBtn");
    const langModal = document.getElementById("langModal");
    const langBackdrop = document.getElementById("langBackdrop");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const langGrid = document.getElementById("langGrid");

    const petalElements = [];

    buildDefs(defs);
    buildStemAndLeaves(stemLayer);
    buildSepals(roseCrown);
    buildRosePetals(defs, roseCrown, petalElements);
    buildRoseCore(roseCrown);
    buildLightMotes(lightMotes);

    let activePetal = null;
    let hideTimer = null;

    function showLanguageTooltip(idx, sticky = false) {
      const item = TRANSLATIONS[idx];
      if (!item) return;

      clearTimeout(hideTimer);
      if (activePetal) {
        activePetal.classList.remove("is-highlighted");
      }

      activePetal = petalElements[idx];
      if (activePetal) {
        activePetal.classList.add("is-highlighted");
      }

      tooltipBadge.textContent = `${item.language} (${item.nativeName}) • ${item.script} Script`;
      tooltipPhrase.textContent = item.phrase;
      tooltipPhrase.dir = item.rtl ? "rtl" : "ltr";
      tooltipRoman.textContent = `${item.romanized} — ${item.region}`;
      tooltip.hidden = false;

      if (sticky) {
        hideTimer = setTimeout(clearTooltip, 4800);
      }
    }

    function clearTooltip() {
      clearTimeout(hideTimer);
      tooltip.hidden = true;
      if (activePetal) {
        activePetal.classList.remove("is-highlighted");
        activePetal = null;
      }
    }

    petalElements.forEach((petal, idx) => {
      petal.addEventListener("mouseenter", () => showLanguageTooltip(idx, false));
      petal.addEventListener("mouseleave", () => clearTooltip());
      petal.addEventListener("focus", () => showLanguageTooltip(idx, false));
      petal.addEventListener("blur", () => clearTooltip());
      petal.addEventListener("click", (e) => {
        e.stopPropagation();
        showLanguageTooltip(idx, true);
      });
    });

    scene.addEventListener("click", () => clearTooltip());

    // Replay the full 15-second rosebud -> bloom animation
    replayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      clearTooltip();
      scene.classList.add("is-restarting");
      void scene.offsetWidth;
      scene.classList.remove("is-restarting");
    });

    // Populate clean language directory modal
    TRANSLATIONS.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "lang-card";

      const meta = document.createElement("div");
      meta.className = "lang-card__meta";
      const langSpan = document.createElement("span");
      langSpan.textContent = `${item.language} (${item.nativeName})`;
      const scriptSpan = document.createElement("span");
      scriptSpan.textContent = item.script;
      meta.append(langSpan, scriptSpan);

      const phraseDiv = document.createElement("div");
      phraseDiv.className = "lang-card__phrase";
      phraseDiv.dir = item.rtl ? "rtl" : "ltr";
      phraseDiv.textContent = item.phrase;

      const romanDiv = document.createElement("div");
      romanDiv.className = "lang-card__roman";
      romanDiv.textContent = item.romanized;

      card.append(meta, phraseDiv, romanDiv);
      card.addEventListener("click", () => {
        closeModal();
        showLanguageTooltip(idx, true);
      });
      langGrid.appendChild(card);
    });

    function openModal() {
      langModal.hidden = false;
      listBtn.setAttribute("aria-expanded", "true");
    }

    function closeModal() {
      langModal.hidden = true;
      listBtn.setAttribute("aria-expanded", "false");
    }

    listBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal();
    });
    closeModalBtn.addEventListener("click", closeModal);
    langBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !langModal.hidden) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
