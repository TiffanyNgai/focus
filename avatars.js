/* Lounge characters: flat, calm illustrations (animals and a few objects) drawn in SVG.
   Every character is a bust in a 80×80 box: the lower part sits behind the lounge table.
   Eyes are half-lidded on purpose, so everyone looks quietly focused rather than cute. */
(function () {
  const INK = '#2b2730';

  // calm, half-closed eye with a flat lid
  const eye = (x, y, r = 2.6) => `<path d="M${x - r} ${y}a${r} ${r} 0 0 0 ${2 * r} 0Z" fill="${INK}"/>`
    + `<path d="M${x - r - .2} ${y}h${2 * r + .4}" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`
    + `<circle cx="${x + r * .35}" cy="${y + r * .45}" r=".6" fill="#fff" opacity=".8"/>`;
  const eyes = (a, b, y, r) => `<g class="blink">${eye(a, y, r)}${eye(b, y, r)}</g>`;
  const shoulders = (fill, y = 57) => `<path d="M9 80C9 ${y + 8} 21 ${y} 40 ${y}S71 ${y + 8} 71 80Z" fill="${fill}"/>`;
  const collar = (fill, y = 57) => `<path d="M30 ${y + 1}Q40 ${y + 8} 50 ${y + 1}" stroke="${fill}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const mouth = (y, w = 3) => `<path d="M${40 - w} ${y}Q40 ${y + 2} ${40 + w} ${y}" stroke="${INK}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;

  // a ring of spikes, used for the durian and the hedgehog's back
  function spiky(cx, cy, rx, ry, n, len, fill, from = 0, to = 1) {
    const at = (a, k) => `${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`;
    const span = (to - from) * Math.PI * 2, base = from * Math.PI * 2 - Math.PI / 2;
    let d = 'M' + at(base, 1);
    for (let i = 0; i < n; i++) {
      d += 'L' + at(base + span * (i + .5) / n, 1 + len) + 'L' + at(base + span * (i + 1) / n, 1);
    }
    return `<path d="${d}Z" fill="${fill}"/>`;
  }
  // climbing holds share a bolt and a soft highlight, so the set reads as one family
  const bolt = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2730" opacity=".5"/>`
    + `<circle cx="${x}" cy="${y}" r="${r * .55}" fill="#1b1820"/>`;
  const gloss = d => `<path d="${d}" fill="#fff" opacity=".22"/>`;

  const DRAW = {
    fox: () => shoulders('#c9a24a') + collar('#a8842f')
      + '<path d="M20 31L18 6L37 20Z" fill="#d9733a"/><path d="M60 31L62 6L43 20Z" fill="#d9733a"/>'
      + '<path d="M18.7 14L18 6L25 11Z" fill="#3a2a24"/><path d="M61.3 14L62 6L55 11Z" fill="#3a2a24"/>'
      + '<path d="M17 31Q18 17 40 17Q62 17 63 31L58 45Q50 57 40 58Q30 57 22 45Z" fill="#e0803f"/>'
      + '<path d="M23 42Q32 40 40 50Q48 40 57 42Q50 57 40 58Q30 57 23 42Z" fill="#f4ece2"/>'
      + eyes(31, 49, 36) + '<ellipse cx="40" cy="49.5" rx="2.7" ry="2" fill="#2b2730"/>',
    bear: () => shoulders('#4f7a5a') + collar('#3b5f45')
      + '<circle cx="24" cy="21" r="7.5" fill="#8a5e3c"/><circle cx="56" cy="21" r="7.5" fill="#8a5e3c"/>'
      + '<circle cx="24" cy="21" r="3.6" fill="#6d4729"/><circle cx="56" cy="21" r="3.6" fill="#6d4729"/>'
      + '<circle cx="40" cy="37" r="20" fill="#8a5e3c"/><ellipse cx="40" cy="46" rx="9" ry="6.8" fill="#c9a07a"/>'
      + eyes(31.5, 48.5, 35) + '<ellipse cx="40" cy="43" rx="3.2" ry="2.3" fill="#2b2730"/>' + mouth(48, 2.2),
    cat: () => shoulders('#34405e') + collar('#26304a')
      + '<path d="M22 30L21 9L36 21Z" fill="#8e96a3"/><path d="M58 30L59 9L44 21Z" fill="#8e96a3"/>'
      + '<path d="M23.5 25L23 14L31 21Z" fill="#c4a7a7"/><path d="M56.5 25L57 14L49 21Z" fill="#c4a7a7"/>'
      + '<ellipse cx="40" cy="38" rx="20" ry="18" fill="#8e96a3"/>'
      + '<path d="M36 22.5v5M40 21.5v6M44 22.5v5" stroke="#6a717d" stroke-width="1.8" stroke-linecap="round"/>'
      + eyes(31.5, 48.5, 38) + '<path d="M38.2 44.5h3.6L40 46.6Z" fill="#b98585"/>'
      + '<path d="M22 45l9 .8M22 49l9-.6M58 45l-9 .8M58 49l-9-.6" stroke="#dfe3ea" stroke-width=".9" stroke-linecap="round"/>',
    owl: () => '<path d="M14 80C12 50 18 18 40 16C62 18 68 50 66 80Z" fill="#7a6248"/>'
      + '<path d="M18 22L24 10L30 19ZM62 22L56 10L50 19Z" fill="#7a6248"/>'
      + '<path d="M14 80C12 62 16 52 22 50C24 62 22 72 24 80ZM66 80C68 62 64 52 58 50C56 62 58 72 56 80Z" fill="#5f4a35"/>'
      + '<path d="M28 58Q40 54 52 58Q50 72 40 74Q30 72 28 58Z" fill="#cdb894"/>'
      + '<circle cx="31" cy="36" r="9.5" fill="#e8dcc6"/><circle cx="49" cy="36" r="9.5" fill="#e8dcc6"/>'
      + '<circle cx="31" cy="36" r="5.2" fill="#d99a3a"/><circle cx="49" cy="36" r="5.2" fill="#d99a3a"/>'
      + '<g class="blink"><circle cx="31" cy="36.6" r="2.7" fill="#2b2730"/><circle cx="49" cy="36.6" r="2.7" fill="#2b2730"/>'
      + '<path d="M25.6 34.4A5.4 5.4 0 0 1 36.4 34.4ZM43.6 34.4A5.4 5.4 0 0 1 54.4 34.4Z" fill="#e8dcc6"/></g>'
      + '<path d="M37.5 43h5L40 48Z" fill="#d99a3a"/>',
    frog: () => shoulders('#e2b23c') + '<path d="M40 57v23" stroke="#c8962a" stroke-width="1.6"/>'
      + '<circle cx="28" cy="29" r="8.5" fill="#6f9f58"/><circle cx="52" cy="29" r="8.5" fill="#6f9f58"/>'
      + '<ellipse cx="40" cy="43" rx="22" ry="15" fill="#6f9f58"/>'
      + '<circle cx="28" cy="29" r="5" fill="#f4f1e6"/><circle cx="52" cy="29" r="5" fill="#f4f1e6"/>'
      + eyes(28, 52, 29.5, 2.8) + '<path d="M30 48Q40 52 50 48" stroke="#2b2730" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
      + '<circle cx="36" cy="42" r=".9" fill="#4d7a3c"/><circle cx="44" cy="42" r=".9" fill="#4d7a3c"/>',
    panda: () => shoulders('#5a6b7d') + collar('#46566a')
      + '<circle cx="23.5" cy="21" r="7.5" fill="#2b2730"/><circle cx="56.5" cy="21" r="7.5" fill="#2b2730"/>'
      + '<circle cx="40" cy="37" r="20" fill="#f4f2ee"/>'
      + '<ellipse cx="31" cy="37" rx="6" ry="7.5" transform="rotate(25 31 37)" fill="#2b2730"/>'
      + '<ellipse cx="49" cy="37" rx="6" ry="7.5" transform="rotate(-25 49 37)" fill="#2b2730"/>'
      + '<g class="blink"><path d="M28.6 37a2.4 2.4 0 0 0 4.8 0Z" fill="#f4f2ee"/><path d="M46.6 37a2.4 2.4 0 0 0 4.8 0Z" fill="#f4f2ee"/>'
      + '<path d="M27.8 37h6.4M45.8 37h6.4" stroke="#f4f2ee" stroke-width="1.3" stroke-linecap="round"/></g>'
      + '<ellipse cx="40" cy="45" rx="3" ry="2.2" fill="#2b2730"/>' + mouth(49.5, 2.2),
    penguin: () => '<path d="M13 80C11 48 18 14 40 14C62 14 69 48 67 80Z" fill="#2c3446"/>'
      + '<path d="M23 35Q23 21 33 22Q40 27 47 22Q57 21 57 35Q57 54 40 56Q23 54 23 35Z" fill="#f2f0ea"/>'
      + '<path d="M26 58Q40 66 54 58L56 65Q40 74 24 65Z" fill="#b5524b"/><path d="M48 64l5 14h-8z" fill="#b5524b"/>'
      + eyes(32, 48, 36) + '<path d="M36.5 42h7L40 47Z" fill="#e3a23e"/>',
    raccoon: () => shoulders('#4a6a8e') + collar('#39577a')
      + '<path d="M21 30Q18 14 29 16L33 24ZM59 30Q62 14 51 16L47 24Z" fill="#7b766f"/>'
      + '<ellipse cx="40" cy="38" rx="20" ry="18.5" fill="#9a948c"/>'
      + '<path d="M20 36Q30 29 40 34Q50 29 60 36Q56 44 48 42Q44 40 40 41Q36 40 32 42Q24 44 20 36Z" fill="#3b3740"/>'
      + '<path d="M30 46Q40 42 50 46Q48 56 40 57Q32 56 30 46Z" fill="#ece8e1"/>'
      + '<g class="blink"><path d="M28.4 36.6a2.6 2.6 0 0 0 5.2 0Z" fill="#f4f1ea"/><path d="M46.4 36.6a2.6 2.6 0 0 0 5.2 0Z" fill="#f4f1ea"/></g>'
      + '<ellipse cx="40" cy="47.5" rx="2.6" ry="1.9" fill="#2b2730"/>',
    shiba: () => shoulders('#a8463d') + '<path d="M28 58L40 70L52 58Z" fill="#c25a4e"/>'
      + '<path d="M20 31L22 9L35 20Z" fill="#d48f52"/><path d="M60 31L58 9L45 20Z" fill="#d48f52"/>'
      + '<path d="M23 26L24 15L31 21Z" fill="#f1dcc0"/><path d="M57 26L56 15L49 21Z" fill="#f1dcc0"/>'
      + '<path d="M19 34Q19 18 40 18Q61 18 61 34Q61 55 40 57Q19 55 19 34Z" fill="#d99a5b"/>'
      + '<path d="M24 43Q32 41 40 47Q48 41 56 43Q53 56 40 57Q27 56 24 43Z" fill="#f4e6d2"/>'
      + '<ellipse cx="32" cy="30.5" rx="2.4" ry="1.4" fill="#f4e6d2"/><ellipse cx="48" cy="30.5" rx="2.4" ry="1.4" fill="#f4e6d2"/>'
      + eyes(32, 48, 36.5) + '<ellipse cx="40" cy="46" rx="2.7" ry="2" fill="#2b2730"/>' + mouth(50, 2.4),
    rabbit: () => shoulders('#8f86b8') + collar('#766da0')
      + '<ellipse cx="31" cy="14" rx="5.5" ry="14" transform="rotate(-8 31 14)" fill="#ebe5da"/>'
      + '<ellipse cx="49" cy="14" rx="5.5" ry="14" transform="rotate(8 49 14)" fill="#ebe5da"/>'
      + '<ellipse cx="31" cy="15" rx="2.6" ry="10" transform="rotate(-8 31 15)" fill="#d6b4ae"/>'
      + '<ellipse cx="49" cy="15" rx="2.6" ry="10" transform="rotate(8 49 15)" fill="#d6b4ae"/>'
      + '<ellipse cx="40" cy="40" rx="18.5" ry="17" fill="#ebe5da"/>'
      + eyes(32, 48, 39) + '<path d="M38.4 45h3.2L40 46.8Z" fill="#c99a96"/>' + mouth(48.6, 2),
    avocado: () => '<path d="M40 8C26 8 18 26 15 44C12 64 24 80 40 80S68 64 65 44C62 26 54 8 40 8Z" fill="#3f6b35"/>'
      + '<path d="M40 13C29 13 23 28 20.5 45C18 61 28 75 40 75S62 61 59.5 45C57 28 51 13 40 13Z" fill="#cfe08f"/>'
      + '<circle cx="40" cy="55" r="9.5" fill="#8a5a3a"/><circle cx="37" cy="52" r="2.4" fill="#a8744f"/>'
      + eyes(33.5, 46.5, 33, 2.4) + mouth(39.5, 2.2),
    mushroom: () => '<path d="M27 30H53V80H27Z" fill="#eee3cd"/><path d="M27 30H31V80H27Z" fill="#dccdb0"/>'
      + '<path d="M10 36Q11 7 40 7Q69 7 70 36Q40 42 10 36Z" fill="#b8553f"/>'
      + '<circle cx="27" cy="20" r="4" fill="#f2e7d4"/><circle cx="45" cy="14" r="3" fill="#f2e7d4"/><circle cx="57" cy="26" r="3.6" fill="#f2e7d4"/><circle cx="36" cy="28" r="2.2" fill="#f2e7d4"/>'
      + eyes(34, 46, 47, 2.4) + mouth(53, 2.2),
    cactus: () => '<path d="M26 26Q26 12 40 12Q54 12 54 26V80H26Z" fill="#5f9a6b"/>'
      + '<path d="M26 48H18Q13 48 13 43V34Q13 30 17 30Q21 30 21 34V41H26Z" fill="#5f9a6b"/>'
      + '<path d="M54 54H62Q67 54 67 49V38Q67 34 63 34Q59 34 59 38V47H54Z" fill="#5f9a6b"/>'
      + '<path d="M33 16v56M47 16v56" stroke="#4f8459" stroke-width="1.2"/>'
      + '<g fill="#e9efd8"><circle cx="30" cy="22" r=".9"/><circle cx="50" cy="24" r=".9"/><circle cx="29" cy="56" r=".9"/><circle cx="51" cy="60" r=".9"/><circle cx="16" cy="38" r=".8"/><circle cx="64" cy="42" r=".8"/></g>'
      + '<circle cx="40" cy="11" r="3.4" fill="#e48aa0"/><circle cx="36.5" cy="12.5" r="2.6" fill="#e48aa0"/><circle cx="43.5" cy="12.5" r="2.6" fill="#e48aa0"/><circle cx="40" cy="12" r="1.5" fill="#f4d36a"/>'
      + eyes(34.5, 45.5, 34, 2.4) + mouth(40.5, 2),
    coffee: () => '<path d="M33 4q-3 4 0 8t0 8M40 2q-3 4 0 8t0 8M47 4q-3 4 0 8t0 8" stroke="#fff" stroke-opacity=".35" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
      + '<path d="M19 30H61L57 80H23Z" fill="#f2ece2"/><path d="M21 48H59L58 62H22Z" fill="#9a6a45"/>'
      + '<rect x="16" y="22" width="48" height="9" rx="3" fill="#4a3a32"/><rect x="22" y="18" width="36" height="6" rx="2" fill="#5c4a40"/>'
      + eyes(34, 46, 38, 2.4) + mouth(43.5, 2.2)
      + '<path d="M36 55h8" stroke="#f2ece2" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>',
    robot: () => shoulders('#6d7d92') + '<rect x="33" y="52" width="14" height="8" fill="#56657a"/>'
      + '<path d="M40 16V8" stroke="#56657a" stroke-width="2"/><circle cx="40" cy="7" r="3" fill="#e2a23c"/>'
      + '<rect x="14" y="30" width="6" height="12" rx="2" fill="#56657a"/><rect x="60" y="30" width="6" height="12" rx="2" fill="#56657a"/>'
      + '<rect x="19" y="15" width="42" height="40" rx="10" fill="#a9b7c8"/>'
      + '<rect x="24" y="23" width="32" height="22" rx="6" fill="#26303f"/>'
      + '<g class="blink"><rect x="29" y="31.5" width="7" height="3" rx="1.5" fill="#7fe0d0"/><rect x="44" y="31.5" width="7" height="3" rx="1.5" fill="#7fe0d0"/></g>'
      + '<path d="M36 40h8" stroke="#7fe0d0" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>',
    astronaut: () => shoulders('#e9ebef') + '<rect x="47" y="63" width="9" height="6" rx="1.5" fill="#d9773e"/>'
      + '<path d="M30 58Q40 64 50 58" stroke="#c4c8d0" stroke-width="2" fill="none"/>'
      + '<circle cx="40" cy="34" r="22" fill="#f1f2f5"/><circle cx="40" cy="34" r="22" fill="none" stroke="#c4c8d0" stroke-width="1.5"/>'
      + '<rect x="24" y="23" width="32" height="24" rx="11" fill="#22314f"/>'
      + '<path d="M28 31Q31 26 37 25.5" stroke="#9fb6e0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>'
      + '<circle cx="50" cy="40" r="1.6" fill="#9fb6e0" opacity=".6"/>',

    // ----- fruit and friends -----
    durian: () => '<path d="M40 9q-2-6 3-7" stroke="#6b5a35" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + spiky(40, 41, 22, 23, 15, .3, '#7c8a3e')
      + '<ellipse cx="40" cy="41" rx="21" ry="22" fill="#9aa64c"/>'
      + '<path d="M27 23q-5 14-4 28M53 23q5 14 4 28" stroke="#7c8a3e" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
      + eyes(32, 48, 39, 2.6) + mouth(47, 2.4),
    banana: () => '<path d="M47 12q-3-6 3-8" stroke="#8a6b3a" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<path d="M48 11q15 18 11 39-4 21-24 29-16-13-16-35 0-23 29-33Z" fill="#f2c744"/>'
      + '<path d="M48 11q-25 12-27 34 0 14 7 24-13-12-13-30 0-24 33-28Z" fill="#dcae2e"/>'
      + '<path d="M33 78q3 2 6 2" stroke="#8a6b3a" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + gloss('M44 20q7 10 7 22-1-13-9-21Z')
      + eyes(33, 49, 44, 2.5) + mouth(52, 2.3),
    mango: () => '<path d="M45 11q8-7 16-4-3 8-12 9Z" fill="#5f8a4a"/>'
      + '<path d="M41 13q2-4 5-5" stroke="#4f7a3c" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
      + '<path d="M40 13c15 0 24 13 24 27 0 17-11 26-24 26s-24-9-24-26c0-14 9-27 24-27Z" fill="#e8a33c"/>'
      + '<path d="M40 13c10 0 16 6 20 14-6 5-15 7-25 4-5-2-9-4-11-8 4-6 9-10 16-10Z" fill="#dd6f3a"/>'
      + gloss('M24 29q6-8 14-9-9 5-11 13Z')
      + eyes(32, 48, 41, 2.6) + mouth(49, 2.4),
    hedgehog: () => spiky(40, 42, 25, 23, 11, .28, '#5e4e40', .5, 1.5)
      + '<ellipse cx="40" cy="42" rx="24" ry="22" fill="#6b5a4a"/>'
      + '<path d="M18 46q6-10 22-10t22 10q-5 15-22 15T18 46Z" fill="#e3d2bb"/>'
      + eyes(32, 48, 44, 2.4) + '<ellipse cx="40" cy="52" rx="2.8" ry="2" fill="#2b2730"/>',

    // ----- climbing holds: the shapes you actually pull on -----
    // each keeps its real silhouette: deep incut, thin edge, round dome, narrow rail, finger hole
    jug: () => '<path d="M12 80q0-38 10-50t18-12q8 0 18 12t10 50Z" fill="#3f78b5"/>'
      + '<path d="M19 28q7-9 21-9t21 9q-3 10-21 10t-21-10Z" fill="#28527f"/>'
      + gloss('M25 24q5-7 13-8-8 5-10 11Z')
      + eyes(31, 49, 46, 2.6) + mouth(54, 2.6),
    crimp: () => '<path d="M11 80q0-38 9-50h40q9 12 9 50Z" fill="#c4453f"/>'
      + '<path d="M20 32h40q2 4 3 8H17q1-4 3-8Z" fill="#8f2f2c"/>'
      + gloss('M24 34h14q-10 2-12 4Z')
      + eyes(31, 49, 50, 2.4) + mouth(57, 2.3),
    sloper: () => '<path d="M4 80q4-58 36-58t36 58Z" fill="#e0a13c"/>'
      + '<path d="M4 80q1-14 4-25 33-10 64 0 3 11 4 25Z" fill="#c4842c" opacity=".45"/>'
      + gloss('M17 44q9-16 22-17-14 7-18 22Z')
      + eyes(31, 49, 46, 2.6) + mouth(54, 2.6),
    pinch: () => '<path d="M17 80q0-18 6-26l5 3v23Z" fill="#487b53"/>'
      + '<path d="M63 80q0-18-6-26l-5 3v23Z" fill="#487b53"/>'
      + '<path d="M27 80V24q0-10 13-10t13 10v56Z" fill="#5f9a6b"/>'
      + '<path d="M27 28q5-6 13-6t13 6v7q-5-5-13-5t-13 5Z" fill="#487b53"/>'
      + eyes(34, 46, 46, 2.3) + mouth(53, 2),
    pocket: () => '<path d="M8 80q0-52 32-52t32 52Z" fill="#8f6bb5"/>'
      + gloss('M18 48q8-15 19-17-13 7-15 20Z')
      + eyes(31, 49, 42, 2.5)
      + '<ellipse cx="40" cy="56" rx="9" ry="7" fill="#5e4580"/>'
      + '<ellipse cx="40" cy="55" rx="6.5" ry="5" fill="#271c36"/>',
    chalkbag: () => '<path d="M16 22q11-6 24-6t24 6l-3 12v24q0 10-21 10t-21-10V34Z" fill="#c9705a"/>'
      + '<path d="M19 33q9 5 21 5t21-5v6q-9 5-21 5t-21-5Z" fill="#a8523f"/>'
      + '<ellipse cx="40" cy="21" rx="23" ry="6" fill="#efe6d8"/>'
      + '<path d="M12 26q5-7 11-6M68 26q-5-7-11-6" stroke="#8a6f5a" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      + eyes(31, 49, 50, 2.4) + mouth(57, 2.2),
    shoe: () => '<path d="M8 66q1-11 8-19 9-11 23-17 11-5 17 3t2 24q-1 6-3 9Z" fill="#2f5e92"/>'
      + '<path d="M8 66q0-6 2-11 26 8 48 1-1 6-3 10Z" fill="#c4453f"/>'
      + '<path d="M30 25q10 4 20 2M25 35q12 5 26 2" stroke="#1f4570" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      + gloss('M22 36q8-12 19-16-13 9-15 19Z')
      + eyes(27, 44, 48, 2.3) + mouth(55, 2.2),
  };

  // grouped so the picker reads as a tidy set rather than a jumble
  const GROUPS = [
    ['Animals', [
      ['fox', 'Fox', '#e0803f'], ['bear', 'Bear', '#8a5e3c'], ['cat', 'Cat', '#8e96a3'], ['owl', 'Owl', '#d99a3a'],
      ['frog', 'Frog', '#6f9f58'], ['panda', 'Panda', '#5a6b7d'], ['penguin', 'Penguin', '#b5524b'],
      ['raccoon', 'Raccoon', '#4a6a8e'], ['shiba', 'Shiba', '#d99a5b'], ['rabbit', 'Rabbit', '#8f86b8'],
      ['hedgehog', 'Hedgehog', '#7d6a57'],
    ]],
    ['Fruit and snacks', [
      ['banana', 'Banana', '#f2c744'], ['mango', 'Mango', '#e8a33c'], ['durian', 'Durian', '#9aa64c'],
      ['avocado', 'Avocado', '#7fa04a'], ['mushroom', 'Mushroom', '#b8553f'], ['cactus', 'Cactus', '#5f9a6b'],
      ['coffee', 'Coffee', '#9a6a45'],
    ]],
    ['Bouldering', [
      ['jug', 'Jug', '#3f78b5'], ['crimp', 'Crimp', '#c4453f'], ['sloper', 'Sloper', '#e0a13c'],
      ['pinch', 'Pinch', '#5f9a6b'], ['pocket', 'Pocket', '#8f6bb5'], ['chalkbag', 'Chalk bag', '#c9705a'],
      ['shoe', 'Climbing shoe', '#2f5e92'],
    ]],
    ['Out of this world', [
      ['robot', 'Robot', '#7fe0d0'], ['astronaut', 'Astronaut', '#d9773e'],
    ]],
  ].map(([group, rows]) => ({ group, items: rows.map(([id, name, accent]) => ({ id, name, accent, group })) }));
  const CHARS = GROUPS.flatMap(g => g.items);

  const svg = c => `<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">${(DRAW[c.id] || DRAW.fox)()}</svg>`;

  // someone focusing without a profile: a plain, faceless silhouette
  const GUEST = '<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">'
    + '<path d="M9 80C9 65 21 57 40 57S71 65 71 80Z" fill="rgba(255,255,255,.22)"/>'
    + '<circle cx="40" cy="36" r="17" fill="rgba(255,255,255,.3)"/></svg>';

  const hash = s => { let h = 0; for (const ch of String(s || '')) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h; };
  // the character a person shows: their pick, or a stable default based on their name
  const resolve = (id, name) => CHARS.find(c => c.id === id) || CHARS[hash(name) % CHARS.length];

  window.Avatars = { list: CHARS, groups: GROUPS, resolve, svg, guest: () => GUEST };
})();
