// Ficus — the mascot, drawn in SVG. level 1..10 → 5 moods.
(function () {
  function mood(level) {
    var l = Math.max(1, Math.min(10, Math.round(level || 6)));
    return l >= 9 ? 'bloom' : l >= 7 ? 'happy' : l >= 5 ? 'meh' : l >= 3 ? 'tired' : 'wilted';
  }

  var PLANT = {
    bloom:
      '<path d="M100 90 V40" stroke="#4F8A5B" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M100 74 q-38 -2 -46 -28 q34 -2 46 28z" fill="#5E9B6B"/>' +
      '<path d="M100 60 q32 -12 42 -38 q-36 4 -42 38z" fill="#82BF80"/>' +
      '<circle cx="100" cy="18" r="8" fill="#F48A7A"/><circle cx="111" cy="26" r="8" fill="#F48A7A"/><circle cx="107" cy="39" r="8" fill="#F48A7A"/><circle cx="93" cy="39" r="8" fill="#F48A7A"/><circle cx="89" cy="26" r="8" fill="#F48A7A"/>' +
      '<circle cx="100" cy="29" r="7" fill="#F2C230"/>' +
      '<path d="M150 54 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z M48 28 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" fill="#F2B544"/>',
    happy:
      '<path d="M100 90 V36" stroke="#4F8A5B" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M100 74 q-38 -2 -46 -28 q34 -2 46 28z" fill="#5E9B6B"/>' +
      '<path d="M100 58 q32 -12 42 -38 q-36 4 -42 38z" fill="#82BF80"/>' +
      '<path d="M100 40 q-10 -22 2 -36 q12 18 -2 36z" fill="#6FAE72"/>',
    meh:
      '<path d="M100 90 V46" stroke="#5B8E5E" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M100 72 q-32 8 -48 -4 q26 -16 48 4z" fill="#6E9F6E"/>' +
      '<path d="M100 58 q32 -10 48 4 q-28 12 -48 -4z" fill="#86B47E"/>' +
      '<path d="M100 48 q-6 -16 2 -26 q8 12 -2 26z" fill="#79AA74"/>',
    tired:
      '<path d="M100 90 C100 68 110 56 128 52" stroke="#6E8B55" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M102 76 q-32 8 -42 26 q28 -2 42 -26z" fill="#8DAA6A"/>' +
      '<path d="M128 52 q18 4 22 24 q-18 -6 -22 -24z" fill="#9DB775"/>' +
      '<path d="M148 34 h8 l-8 9 h8 M162 20 h6 l-6 7 h6" stroke="#8A7A6C" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    wilted:
      '<path d="M100 90 C100 62 120 46 142 64" stroke="#8A8A55" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M142 64 q6 22 -6 36 q-8 -18 6 -36z" fill="#A9AE5E"/>' +
      '<path d="M114 56 q-16 16 -12 36 q14 -14 12 -36z" fill="#B5B26A"/>' +
      '<path d="M34 140 q12 -12 26 -4 q-12 10 -26 4z" fill="#B9A86A"/>'
  };

  var POT =
    '<ellipse cx="100" cy="146" rx="44" ry="4" fill="#6B3E26" opacity="0.15"/>' +
    '<path d="M62 100 h76 l-10 46 h-56z" fill="#D9622A"/>' +
    '<rect x="56" y="88" width="88" height="15" rx="6" fill="#E8752A"/>' +
    '<rect x="64" y="91" width="34" height="5" rx="2.5" fill="#FFFFFF" opacity="0.45"/>';

  var FACE = {
    bloom:
      '<path d="M80 118 q6 -8 12 0 M108 118 q6 -8 12 0" stroke="#4A2316" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M90 124 q10 14 20 0z" fill="#4A2316"/>' +
      '<circle cx="74" cy="128" r="5" fill="#F7B49A" opacity="0.8"/><circle cx="126" cy="128" r="5" fill="#F7B49A" opacity="0.8"/>',
    happy:
      '<circle cx="86" cy="118" r="4.5" fill="#4A2316"/><circle cx="114" cy="118" r="4.5" fill="#4A2316"/>' +
      '<path d="M92 127 q8 8 16 0" stroke="#4A2316" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="74" cy="128" r="5" fill="#F7B49A" opacity="0.7"/><circle cx="126" cy="128" r="5" fill="#F7B49A" opacity="0.7"/>',
    meh:
      '<circle cx="86" cy="119" r="4.5" fill="#4A2316"/><circle cx="114" cy="119" r="4.5" fill="#4A2316"/>' +
      '<path d="M93 131 h14" stroke="#4A2316" stroke-width="4" stroke-linecap="round"/>',
    tired:
      '<path d="M80 119 q6 4 12 0 M108 119 q6 4 12 0" stroke="#4A2316" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M93 131 q3.5 -3 7 0 t7 0" stroke="#4A2316" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    wilted:
      '<path d="M80 112 l9 -3 M120 112 l-9 -3" stroke="#4A2316" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="86" cy="120" r="4.5" fill="#4A2316"/><circle cx="114" cy="120" r="4.5" fill="#4A2316"/>' +
      '<path d="M92 134 q8 -8 16 0" stroke="#4A2316" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M84 127 q-4 7 0 9 q4 -2 0 -9z" fill="#7FC0F0"/>'
  };

  window.Ficus = {
    mood: mood,
    svg: function (level, cls, label) {
      var m = mood(level);
      var a = label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"';
      return '<svg class="' + (cls || 'ficus') + '" viewBox="0 0 200 150"' + a + '>' + PLANT[m] + POT + FACE[m] + '</svg>';
    }
  };
})();
