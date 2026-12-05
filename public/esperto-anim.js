// Esperto picture animations (an OPTIONAL setting, off by default: Esperto settings > "Animation explanation").
// Each animation is a short scene with steps. A step lists the pictures (sprites from /esperto-anim/*.webp, transparent PNG-style cut-outs)
// standing on an SVG background. Esperto explains by voice and calls show_animation / next_step; the student can also tap the arrows.
// Pictures keep their key between steps, so they slide / fade smoothly instead of jumping.
(function () {
  'use strict';

  // ---- SVG backgrounds (800 x 450, ground starts at y = 261) ----
  function bg(mood) {
    var dirty = mood === 'dirty';
    var c = dirty
      ? { s1: '#b8b2a4', s2: '#dcd6c6', hill: '#8c9a6c', g1: '#93a05c', g2: '#7f8a4e', sun: '#e9de9c', cloud: '#c9c4b8' }
      : { s1: '#8fd3ff', s2: '#e2f5ff', hill: '#79cc68', g1: '#62c24c', g2: '#4aa83a', sun: '#ffe066', cloud: '#ffffff' };
    var mud = dirty
      ? '<ellipse cx="170" cy="400" rx="90" ry="16" fill="#7a5b3c" opacity=".55"/><ellipse cx="610" cy="340" rx="70" ry="11" fill="#7a5b3c" opacity=".5"/><ellipse cx="420" cy="430" rx="60" ry="9" fill="#7a5b3c" opacity=".45"/>'
      : '<path d="M60 392q18-10 36 0M690 372q18-10 36 0M330 420q18-10 36 0M520 300q14-8 28 0" stroke="#3f9a30" stroke-width="3" fill="none" stroke-linecap="round"/>';
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" preserveAspectRatio="none">' +
      '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.s1 + '"/><stop offset="1" stop-color="' + c.s2 + '"/></linearGradient>' +
      '<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.g1 + '"/><stop offset="1" stop-color="' + c.g2 + '"/></linearGradient></defs>' +
      '<rect width="800" height="450" fill="url(#s)"/>' +
      '<circle cx="690" cy="72" r="' + (dirty ? 30 : 40) + '" fill="' + c.sun + '" opacity="' + (dirty ? '.7' : '1') + '"/>' +
      (dirty ? '' : '<circle cx="690" cy="72" r="58" fill="' + c.sun + '" opacity=".25"/>') +
      '<g fill="' + c.cloud + '" opacity=".95"><ellipse cx="150" cy="80" rx="52" ry="18"/><ellipse cx="185" cy="68" rx="36" ry="17"/><ellipse cx="430" cy="55" rx="46" ry="15"/><ellipse cx="460" cy="46" rx="30" ry="13"/></g>' +
      '<path d="M0 262Q120 200 250 245T520 238T800 255V270H0Z" fill="' + c.hill + '"/>' +
      '<rect y="258" width="800" height="192" fill="url(#g)"/>' +
      '<path d="M300 450L360 262H470L560 450Z" fill="#dcc08f" opacity="' + (dirty ? '.45' : '.55') + '"/>' +
      mud + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // item = [key, sprite, x%, y%, width%, options]   x,y = bottom-centre of the picture, in % of the scene.  options: fl (mirror), fly (floats)
  var ANIMS = [
    {
      id: 'clean-yard', cls: '3', subject: 'Social Science', lang: 'as',
      title: { as: 'পৰিষ্কাৰ চোতাল', en: 'A clean yard' },
      about: 'A dirty yard full of waste, how flies, mosquitoes and rats come and spread germs, and how sweeping and a dustbin make the yard clean again.',
      steps: [
        { bg: 'dirty', cap: { as: 'এইখন লেতেৰা চোতাল। চাৰিওফালে জাবৰ-জোঁথৰ পৰি আছে।', en: 'This yard is dirty. Waste is lying all around.' },
          items: [['house', 'house-tin', 24, 66, 30], ['banana', 'banana', 52, 86, 6.5], ['bag', 'bag', 64, 78, 5.9], ['bottle', 'bottle', 76, 90, 7.8], ['chips', 'chips', 42, 91, 5.9], ['tin', 'tin', 88, 80, 6.5], ['paper', 'paper', 58, 94, 5.2]] },
        { bg: 'dirty', cap: { as: 'জাবৰৰ ওচৰলৈ মাখি, মহ আৰু ইন্দুৰ আহে। বীজাণু বিয়পি পৰে।', en: 'Flies, mosquitoes and rats come to the waste. Germs spread.' },
          items: [['house', 'house-tin', 24, 66, 30], ['banana', 'banana', 52, 86, 6.5], ['bag', 'bag', 64, 78, 5.9], ['bottle', 'bottle', 76, 90, 7.8], ['chips', 'chips', 42, 91, 5.9], ['tin', 'tin', 88, 80, 6.5], ['paper', 'paper', 58, 94, 5.2],
                  ['fly', 'fly', 50, 74, 5.6, { fly: 1 }], ['mosq', 'mosquito', 68, 70, 6.8, { fly: 1 }], ['rat', 'rat', 84, 90, 9.1, { fl: 1 }], ['germs', 'germs', 60, 88, 8.1]] },
        { bg: 'dirty', cap: { as: 'ছোৱালীজনীয়ে জাৰণিৰে চোতাল পৰিষ্কাৰ কৰি আছে।', en: 'The girl is sweeping the yard with a broom.' },
          items: [['house', 'house-tin', 24, 66, 30], ['banana', 'banana', 52, 86, 6.5], ['bag', 'bag', 64, 78, 5.9], ['girl', 'girl-sweep', 44, 93, 9], ['tin', 'tin', 88, 80, 6.5]] },
        { bg: 'yard', cap: { as: 'ল\'ৰাজনে জাবৰবোৰ ডাষ্টবিনত পেলাইছে।', en: 'The boy puts the waste into the dustbin.' },
          items: [['house', 'house-tin', 24, 66, 30], ['girl', 'girl-sweep', 44, 93, 9], ['bin', 'bin-open', 82, 90, 8], ['boy', 'boy-drop', 66, 92, 9], ['paper', 'paper', 76, 77, 3.9]] },
        { bg: 'yard', cap: { as: 'এতিয়া চোতালখন পৰিষ্কাৰ! আমি সুস্থ থাকিম।', en: 'Now the yard is clean! We stay healthy.' },
          items: [['house', 'house-tin', 24, 66, 30], ['tree', 'tree', 80, 70, 16], ['bush', 'bush', 54, 70, 9], ['pot', 'flowerpot', 42, 84, 5], ['bird', 'bird', 71, 45, 5, { fly: 1 }], ['bfly', 'butterfly', 45, 50, 5, { fly: 1 }],
                  ['bin', 'bin', 90, 90, 7], ['boy', 'boy', 52, 93, 5.5], ['girl', 'girl', 60, 93, 7]] }
      ]
    },
    {
      id: 'waste-pit', cls: '3', subject: 'Social Science', lang: 'as',
      title: { as: 'জাবৰৰ গাঁত', en: 'A pit for waste' },
      about: 'Where to throw household waste: dig a pit, put the waste in it, cover it with soil when it is full, and later plant a tree there.',
      steps: [
        { bg: 'yard', cap: { as: 'ঘৰৰ জাবৰ ক\'ত পেলাম? আমি এটা গাঁত খান্দিম।', en: 'Where do we throw the household waste? We will dig a pit.' },
          items: [['house', 'house-thatch', 22, 66, 26], ['banana', 'banana', 50, 86, 6.5], ['paper', 'paper', 60, 92, 5.2], ['bag', 'bag', 70, 82, 5.9], ['chips', 'chips', 42, 92, 5.9]] },
        { bg: 'yard', cap: { as: 'ল\'ৰাজনে কোৰেৰে মাটি খান্দি গাঁত কৰিছে।', en: 'The boy digs a pit in the soil with a spade.' },
          items: [['house', 'house-thatch', 22, 66, 26], ['boy', 'boy-dig', 58, 93, 9], ['pit', 'pit', 76, 86, 14], ['spade', 'spade', 90, 92, 5]] },
        { bg: 'yard', cap: { as: 'জাবৰবোৰ গাঁতত পেলাওঁ।', en: 'We put the waste into the pit.' },
          items: [['house', 'house-thatch', 22, 66, 26], ['girl', 'girl-point', 52, 93, 9], ['pit', 'pit', 76, 86, 14], ['banana', 'banana', 74, 83, 5.2, { z: 900 }], ['paper', 'paper', 80, 84, 4.2, { z: 900 }]] },
        { bg: 'yard', cap: { as: 'গাঁতটো ভৰি পৰিলে ওপৰত মাটি দি ঢাকি দিম।', en: 'When the pit is full, we cover it with soil.' },
          items: [['house', 'house-thatch', 22, 66, 26], ['boy', 'boy-dig', 58, 93, 9], ['pit', 'pit', 76, 86, 14], ['banana', 'banana', 74, 83, 5.2, { z: 900 }], ['paper', 'paper', 80, 84, 4.2, { z: 900 }]] },
        { bg: 'yard', cap: { as: 'পিছত তাত এজোপা গছ ৰুব পাৰোঁ।', en: 'Later we can plant a tree there.' },
          items: [['house', 'house-thatch', 22, 66, 26], ['girl', 'girl', 56, 93, 7], ['boy', 'boy', 48, 93, 5.5], ['tree', 'tree', 78, 80, 11], ['bird', 'bird', 74, 52, 4, { fly: 1 }]] }
      ]
    },
    {
      id: 'germs', cls: '3', subject: 'Social Science', lang: 'as',
      title: { as: 'বীজাণু আৰু বেমাৰ', en: 'Germs and illness' },
      about: 'Dirty water and waste bring flies, mosquitoes, cockroaches and rats that carry germs and can make us ill, and how a dustbin, a broom and clean water keep us safe.',
      steps: [
        { bg: 'dirty', cap: { as: 'লেতেৰা পানী আৰু জাবৰ।', en: 'Dirty water and waste.' },
          items: [['puddle', 'puddle', 50, 86, 16], ['banana', 'banana', 30, 90, 6.5], ['bag', 'bag', 72, 80, 5.9]] },
        { bg: 'dirty', cap: { as: 'ইয়াত মাখি, মহ, তেলাচোৰা আৰু ইন্দুৰ আহে।', en: 'Flies, mosquitoes, cockroaches and rats come here.' },
          items: [['puddle', 'puddle', 50, 86, 16], ['banana', 'banana', 30, 90, 6.5], ['bag', 'bag', 72, 80, 5.9], ['fly', 'fly', 40, 70, 5.6, { fly: 1 }], ['mosq', 'mosquito', 60, 66, 6.8, { fly: 1 }],
                  ['roach', 'cockroach', 28, 80, 5.6], ['rat', 'rat', 82, 91, 9.1, { fl: 1 }]] },
        { bg: 'dirty', cap: { as: 'ইহঁতে বীজাণু কঢ়িয়াই আনে। বেমাৰ হ\'ব পাৰে।', en: 'They carry germs. We can fall ill.' },
          items: [['puddle', 'puddle', 50, 86, 16], ['banana', 'banana', 30, 90, 6.5], ['bag', 'bag', 72, 80, 5.9], ['fly', 'fly', 40, 70, 5.6, { fly: 1 }], ['mosq', 'mosquito', 60, 66, 6.8, { fly: 1 }],
                  ['germs', 'germs', 48, 74, 12.2], ['girl', 'girl', 90, 93, 7]] },
        { bg: 'yard', cap: { as: 'ডাষ্টবিন, জাৰণি আৰু পৰিষ্কাৰ পানীৰে আমি বীজাণুৰ পৰা বাচোঁ।', en: 'With a dustbin, a broom and clean water we stay safe from germs.' },
          items: [['bin', 'bin', 30, 88, 8], ['broom', 'broom', 46, 90, 6], ['bucket', 'bucket', 60, 90, 6], ['girl', 'girl', 76, 93, 7], ['boy', 'boy', 86, 93, 5.5], ['tree', 'tree', 12, 72, 14]] }
      ]
    }
  ];

  window.ESPERTO_ANIM_BG = bg;
  window.ESPERTO_ANIMS = ANIMS;
})();
