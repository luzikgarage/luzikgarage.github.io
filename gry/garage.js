(() => {
  // luzik/public/art.mjs
  var icons = {
    game: '<path d="M7 6h10c3 0 4 3 5 10 0 3-2 4-4 2l-2-2H8l-2 2c-2 2-4 1-4-2C3 9 4 6 7 6Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2.5-2h.1"/>',
    cup: '<path d="M6 3h12v6a6 6 0 0 1-12 0V3Zm0 2H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5m-5 3v3m-4 3h8m-6 0 2-3 2 3"/>',
    sound: '<path d="M3 9h4l5-4v14l-5-4H3zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    mute: '<path d="M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5"/>',
    edit: '<path d="m4 15 12-12a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1zm10-9 5 5"/>',
    flag: '<path d="m3 21 3-17m0 1q4-3 8-1t8 0l-2 10q-4 2-8 0t-8 1"/><path fill="currentColor" stroke="none" d="m6 5 4-1-1 5-4 1zm7 0 4 1-1 5-4-1zM9 9l4 1-1 4-4-1zm8 1 4-1-1 5-4 1z"/>',
    book: '<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
    zap: '<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>',
    cards: '<rect x="9" y="3" width="12" height="16" rx="2"/><path d="m6 6-3 1a2 2 0 0 0-1 2l3 11a2 2 0 0 0 2 1l4-1m4-12v6m-3-3h6"/>',
    wheel: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M2 11q10-4 20 0M3 14q7-1 7 7m11-7q-7-1-7 7"/>',
    play: '<path fill="currentColor" stroke="none" d="M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1z"/>',
    insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle fill="currentColor" cx="17.5" cy="6.8" r=".6"/>',
    left: '<path d="m10 5-7 7 7 7m-7-7h18"/>',
    right: '<path d="m14 5 7 7-7 7m7-7H3"/>',
    x: '<path d="m5 5 14 14m0-14L5 19"/>',
    check: '<path d="m4 13 5 5 11-12"/>',
    retry: '<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',
    battery: '<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M6 4h2m8 0h2M5 13h4m5 0h5m-2.5-2.5v5"/>',
    key: '<circle cx="7" cy="8" r="5"/><path d="m11 11 10 10m-5-5 3-3m0 6 3-3"/>',
    wrench: '<path d="M14 4a6 6 0 0 0-3 8l-8 6q-2 2 0 4 2 1 4-1l6-8a6 6 0 0 0 8-8l-4 4-4-4 3-3Z"/>',
    tire: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><path d="M12 6v12m-5-9 10 6M7 15l10-6"/>',
    oil: '<path d="M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13zm-3 13q0 3 3 3"/>',
    fuel: '<path d="M3 21V4q0-2 2-2h7q2 0 2 2v17M1 21h15M3 10h11m0 3h2c4 0 0 6 4 6q2 0 2-2V8l-4-4m1 2v3h3"/>',
    plug: '<path d="M8 3v5m8-5v5M5 8h14v4a7 7 0 0 1-14 0zm7 11v3"/>',
    car: '<path d="M2 17v-6l3-6h14l3 6v6zM2 11h20M6 14h1m10 0h1M5 17v3m14-3v3"/>'
  };
  var icon = (key2) => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[key2]}</svg>`;
  var helmet = `<svg viewBox="0 0 18 18" aria-hidden="true" shape-rendering="crispEdges">
<path fill="#744adb" d="M2 17V6h1V4h2V2h7v1h2v2h2v3h-1v5h1v3H9v-1H7v2z"/>
<path fill="#bb9afe" d="M3 11V6h1V4h2V3h6v1h2v2H8v1H6v4zm4 1h8v2H9v-1H7z"/>
<path fill="white" d="M5 5h2V4h4v1H7v1H5z"/>
<path fill="#1b143c" d="M7 7h9v5H7zM3 9h2v2H3z"/>
<path fill="#25dec7" d="M8 8h8v2H8z"/><path fill="#aeffff" d="M12 8h3v1h-3z"/>
</svg>`;
  var letters = {
    G: "M1 0H7V1H8V3H5.5V2H2.5V7H5.5V5.8H4V4H8V8H7V9H1V8H0V1H1Z",
    A: "M1 0H7V1H8V9H5.5V6.6H2.5V9H0V1H1ZM2.5 2V4.6H5.5V2Z",
    R: "M0 0H7V1H8V5H7V6H8V9H5.5V7H4.5V6H2.5V9H0ZM2.5 2V4H5.5V2Z",
    C: "M1 0H7V1H8V3.5H5.5V2H2.5V7H5.5V5.5H8V8H7V9H1V8H0V1H1Z",
    D: "M0 0H6V1H7V2H8V7H7V8H6V9H0ZM2.5 2V7H4.5V6H5.5V3H4.5V2Z",
    E: "M0 0H8V2H2.5V3.5H7V5.5H2.5V7H8V9H0Z"
  };
  function word(s, y, top, base, shade) {
    const paths = [...s].map((c, i) => `<path transform="translate(${i * 9} 0)" d="${letters[c]}"/>`).join("");
    return `<g transform="translate(0 ${y})"><g fill="${shade}" transform="translate(0 .9)">${paths}</g><g fill="${base}" transform="translate(0 .45)">${paths}</g><g fill="${top}">${paths}</g></g>`;
  }
  var title = `<svg aria-hidden="true" viewBox="0 0 58 21" fill-rule="evenodd"><g transform="translate(4 0) skewX(-11)">${word("GARAGE", 0, "#ffffff", "#beb6f5", "#6552a4")}${word("ARCADE", 10.7, "#3bf8da", "#0bb5b4", "#0a6b80")}</g></svg>`;

  // luzik/public/arcade-rules.mjs
  var additions = ["pit", "spark", "code", "parking", "jump", "lights"];
  var pitLimit = 3e4;
  var jumpLimit = 24e3;
  var airTime = 820;
  var launchLimit = 1500;
  function challenge(game2, random) {
    switch (game2) {
      case "pit": {
        const bolts = [];
        for (let wheel = 0; wheel < 4; wheel++) {
          const offset = random(5), step = random(2) ? 2 : 3;
          for (let i = 0; i < 5; i++) bolts.push((offset + i * step) % 5);
        }
        return { bolts };
      }
      case "code":
        return { sequence: Array.from({ length: 10 }, () => random(4)) };
      case "lights":
        return { waits: Array.from({ length: 5 }, () => 1300 + random(2001)) };
      case "jump": {
        const gates = [];
        for (let i = 0; i < 16; i++) gates.push(2100 + i * 1560 - i * i * 11 + random(230));
        return { gates };
      }
      case "parking":
      case "spark":
        return {};
    }
  }
  var lots = [
    [[12, 1, 2], [23, 6, 3], [22, 6, 3], [3, 1, 3], [14, 6, 3], [32, 1, 2]],
    [[12, 1, 2], [19, 6, 2], [27, 1, 2], [33, 1, 2], [4, 6, 3], [23, 6, 2], [30, 1, 2], [14, 6, 2]],
    [[12, 1, 2], [26, 6, 2], [33, 1, 3], [10, 6, 3], [19, 6, 3], [28, 1, 2], [17, 6, 2], [7, 1, 2], [1, 1, 2]]
  ];
  var loadLot = (level) => lots[level].map(([cell, stride, length]) => ({ cell, stride, length }));
  function canMove(cars, index, direction) {
    const car2 = cars[index];
    if (!car2 || Math.abs(direction) !== 1) return false;
    const { cell, stride, length } = car2;
    const entering = cell + stride * (direction === 1 ? length : -1);
    if (entering < 0 || entering >= 36 || stride === 1 && Math.floor(entering / 6) !== Math.floor(cell / 6)) return false;
    return !cars.some((c) => {
      const distance = (entering - c.cell) / c.stride;
      return Number.isInteger(distance) && distance >= 0 && distance < c.length;
    });
  }
  var circuits = [
    { n: 3, source: 3, exit: 8, tiles: [5, 9, 9, 5, 12, 5, 9, 12, 3] },
    { n: 4, source: 8, exit: 7, tiles: [12, 5, 12, 10, 6, 9, 10, 6, 6, 10, 3, 12, 9, 3, 12, 3] },
    { n: 5, source: 5, exit: 19, tiles: [6, 9, 6, 10, 3, 12, 10, 10, 3, 6, 6, 6, 10, 3, 3, 5, 10, 5, 9, 9, 6, 10, 6, 3, 6] }
  ];
  var loadCircuit = (level) => ({ ...circuits[level], tiles: [...circuits[level].tiles] });
  function powered({ n, source, tiles }) {
    const on = /* @__PURE__ */ new Set();
    let at = source, input = 8;
    while (!on.has(at) && tiles[at] & input) {
      on.add(at);
      const output = tiles[at] ^ input;
      if (output === 2 && at % n === n - 1 || output === 8 && at % n === 0) break;
      at += { 1: -n, 2: 1, 4: n, 8: -1 }[output];
      input = { 1: 4, 2: 8, 4: 1, 8: 2 }[output];
    }
    return on;
  }
  function puzzle(game2) {
    const load2 = game2 === "parking" ? loadLot : loadCircuit;
    const s = { level: 0, board: load2(0), moves: 0, points: 1e3, done: false };
    s.step = (action) => {
      if (s.done || !Number.isInteger(action)) return false;
      const board2 = s.board;
      let solved;
      if (game2 === "parking") {
        if (action === 0) {
          s.board = load2(s.level);
        } else {
          const index = Math.abs(action) - 1, direction = Math.sign(action);
          if (!canMove(board2, index, direction)) return false;
          board2[index].cell += direction * board2[index].stride;
        }
        solved = board2[0].cell === 16;
      } else {
        if (action < 0 || action >= board2.tiles.length) return false;
        const mask = board2.tiles[action];
        board2.tiles[action] = mask << 1 & 15 | mask >> 3;
        solved = powered(board2).has(board2.exit) && !!(board2.tiles[board2.exit] & 2);
      }
      s.moves++;
      if (solved) {
        s.level++;
        if (s.level === 3) s.done = true;
        else s.board = load2(s.level);
      }
      s.points = Math.max(100, 1e3 - 5 * s.moves);
      return true;
    };
    return s;
  }
  function ignition({ sequence }) {
    const s = { size: 3, index: 0, lives: 2, rounds: 0, points: 0, done: false };
    s.step = (button2) => {
      if (s.done || !Number.isInteger(button2) || button2 < 0 || button2 > 3) return false;
      s.correct = sequence[s.index] === button2;
      if (!s.correct) {
        s.lives--;
        s.index = 0;
        s.done = s.lives === 0;
      } else if (++s.index === s.size) {
        s.rounds++;
        s.points += s.size * 10 + 50;
        s.done = s.size === sequence.length;
        s.size++;
        s.index = 0;
      }
      return true;
    };
    return s;
  }
  function pitstop({ bolts }) {
    const s = { count: 0, misses: 0, time: 0, points: 0, done: false };
    s.step = (action) => {
      if (s.done || !Array.isArray(action) || action.length !== 2) return false;
      const [t, bolt] = action;
      if (!Number.isInteger(t) || t < s.time || t > pitLimit || !Number.isInteger(bolt) || bolt < 0 || bolt > 4) return false;
      if (t === pitLimit) s.done = true;
      else if (bolt === bolts[s.count]) s.count++;
      else s.misses++;
      if (s.count === 20) s.done = true;
      s.time = t;
      s.points = Math.max(0, 30 * s.count - 20 * s.misses + (s.count === 20 ? Math.floor((pitLimit - t) / 50) : 0));
      return true;
    };
    return s;
  }
  function launches({ waits }) {
    const s = { times: [], points: 0, time: 0, done: false };
    s.step = (ms) => {
      const wait = waits[s.times.length];
      if (s.done || !Number.isInteger(ms) || ms < 0 || ms > wait + launchLimit) return false;
      const reaction = ms - wait;
      s.times.push(reaction);
      s.points += reaction < 0 ? 0 : Math.max(0, 1e3 - reaction);
      s.time += ms;
      s.done = s.times.length === waits.length;
      return true;
    };
    return s;
  }
  function flight({ gates }, jumps, t) {
    let lives = 3, clear = 0, stars = 0, last = null, k = 0;
    for (const gate of gates) {
      if (gate > t) break;
      while (k < jumps.length && jumps[k] <= gate) k++;
      const offset = Math.abs(gate - jumps[k - 1] - airTime / 2);
      const safe = offset <= 215, star = offset <= 85;
      if (safe) clear++;
      else lives--;
      if (star) stars++;
      last = { gate, safe, star };
      if (!lives) break;
    }
    const time = lives ? Math.min(jumpLimit, t) : last.gate;
    return { lives, clear, stars, last, time, points: clear * 50 + stars * 25, done: !lives || time >= jumpLimit };
  }
  function replay(game2, config, actions, elapsed) {
    if (!Array.isArray(actions) || actions.length > 2e3) return null;
    let s;
    if (game2 === "jump") {
      let prev = -airTime;
      for (const t of actions) {
        if (!Number.isInteger(t) || t - prev < airTime || t >= jumpLimit) return null;
        prev = t;
      }
      s = flight(config, actions, jumpLimit);
      if (prev >= s.time) return null;
    } else {
      if (game2 === "pit") s = pitstop(config);
      else if (game2 === "code") s = ignition(config);
      else if (game2 === "lights") s = launches(config);
      else if (game2 === "spark" || game2 === "parking") s = puzzle(game2);
      else return null;
      for (const action of actions) if (!s.step(action)) return null;
    }
    if (!s.done || (s.time || 0) > elapsed + 100) return null;
    return s.points;
  }

  // luzik/public/desert.mjs
  var floor = 237;
  var truckX = 85;
  var ink = "#120e2d";
  function rect(c, x, y, w, h, tint) {
    c.fillStyle = tint;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function ridge(c, time, rate, base, height, color) {
    for (let x = 0; x < 440; x += 4) {
      const t = (x + time * rate) / 22;
      const h = 4 * Math.floor(height * (0.5 + 0.25 * Math.cos(t * 0.56) + 0.19 * Math.sin(t * 1.1) + 0.06 * Math.cos(t * 3.1)) / 4);
      rect(c, x, base - h, 4, h + floor - base, color);
    }
  }
  function landscape(c, t) {
    const sky = c.createLinearGradient(0, 0, 0, 220);
    sky.addColorStop(0, "#1b1552");
    sky.addColorStop(0.52, "#7c39cf");
    sky.addColorStop(1, "#ff738c");
    rect(c, 0, 0, 440, 290, sky);
    for (let i = 0; i < 38; i++) rect(c, (i * 391 + 440 - t * 6e-3) % 440, i * i * 23 % 100, 2, 2, "#dcc4ff");
    for (let i = -47; i <= 47; i += 3) {
      const w = Math.round(Math.sqrt(47 * 47 - i * i));
      rect(c, 337 - w, 112 + i, w * 2, i > 3 ? 2 : 3, i > 5 ? "#ff8b93" : "#ffc897");
    }
    ridge(c, t, 0.016, 202, 79, "#753692");
    ridge(c, t, 0.037, 226, 76, "#46276e");
    for (let i = 0; i < 4; i++) {
      const x = (i * 173 + 7e3 - t * 0.078) % 692 - 60, y = 177 + 14 * (i % 3);
      rect(c, x, y, 8, floor - y, "#271b4e");
      rect(c, x - 10, y + 22, 23, 6, "#271b4e");
      rect(c, x - 10, y + 8, 6, 16, "#271b4e");
      rect(c, x + 12, y + 4, 6, 24, "#271b4e");
    }
    ridge(c, t, 0.09, 237, 32, "#22173e");
    rect(c, 0, floor, 440, 53, ink);
    rect(c, 0, floor, 440, 5, "#ff9cca");
    rect(c, 0, floor + 5, 440, 5, "#934baf");
    for (let i = 0; i < 25; i++) {
      const x = (i * 63 + 11e3 - t * 0.26) % 510 - 50;
      rect(c, x, 250 + i * 19 % 37, 8 + i % 6 * 6, 3, i % 2 ? "#49275d" : "#652c71");
    }
  }
  function truck(c, t, progress, hit) {
    const h = progress === null ? 0 : 4 * 108 * progress * (1 - progress);
    c.save();
    c.translate(truckX, Math.round(floor - h) - 17);
    if (h) c.rotate(0.44 * (progress - 0.5));
    else for (let i = 1; i <= 5; i++) rect(c, -31 - (i * 11 + t * 0.15) % 52, 11 - i % 3 * 3, 11, 3, "#ec86ba");
    const paint = hit ? "#ff406b" : "#be6cff";
    rect(c, -34, -10, 68, 16, ink);
    rect(c, -16, -26, 29, 17, ink);
    rect(c, -13, -23, 25, 12, "#644cd4");
    rect(c, 0, -22, 13, 9, "#65e0fd");
    rect(c, -5, -25, 4, 14, ink);
    rect(c, -17, -26, 29, 4, "#e1bdff");
    for (let i = 0; i < 3; i++) rect(c, 12 + i * 2, -23 + i * 4, 4, 5, paint);
    rect(c, -35, -13, 70, 12, paint);
    rect(c, -37, -14, 20, 3, "#f4cbff");
    rect(c, 16, -14, 17, 3, "#f4cbff");
    rect(c, -34, -3, 69, 4, "#692ba8");
    rect(c, -1, -11, 6, 3, ink);
    rect(c, 30, -10, 6, 5, "#fff9ab");
    rect(c, -37, -10, 6, 5, "#ff496a");
    for (const x of [-21, 21]) {
      rect(c, x - 10, -4, 20, 21, ink);
      rect(c, x - 12, -1, 24, 15, ink);
      rect(c, x - 7, 0, 14, 13, "#9368df");
      rect(c, x - 4, 2, 8, 9, "#271735");
      rect(c, x - 1 + Math.cos(t / 45) * 3, 5 + Math.sin(t / 45) * 3, 3, 3, "#faf1ff");
    }
    c.restore();
  }
  function drawDesert(c, gates, actions, s) {
    const t = s.time;
    landscape(c, t);
    const centre = truckX + 0.26 * airTime / 2;
    rect(c, centre - 56, floor, 112, 8, "#39f2ac");
    rect(c, centre - 22, floor, 44, 8, "#d7fff1");
    rect(c, centre - 2, floor + 8, 4, 7, "#39f2ac");
    const recent = s.last && t - s.last.gate < 420;
    for (const gate of gates) {
      const x = Math.round(truckX + (gate - t) * 0.26);
      if (x < -20 || x > 460) continue;
      if (gate > t) {
        const y = floor - 124;
        c.fillStyle = "#ffde57";
        c.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5, r = i % 2 ? 7 : 15;
          c.lineTo(Math.round(x + r * Math.sin(a)), Math.round(y - r * Math.cos(a)));
        }
        c.fill();
        rect(c, x - 2, y - 3, 4, 4, "white");
      }
      if (gate <= t && !s.last.safe) continue;
      rect(c, x - 15, floor - 30, 30, 30, ink);
      rect(c, x - 12, floor - 28, 24, 24, "#fc534b");
      for (let i = 0; i < 3; i++) rect(c, x - 12 + 8 * i, floor - 26, 4, 18, "#fff0c1");
      rect(c, x - 17, floor - 6, 34, 6, "#ff9750");
    }
    const age = t - (actions.at(-1) ?? -airTime);
    truck(c, t, age < airTime ? age / airTime : null, recent && !s.last.safe);
    if (recent) {
      c.fillStyle = s.last.safe ? "#fff5b4" : "#ffb8d5";
      c.font = "bold 20px monospace";
      c.fillText(s.last.star ? "+75 \u2605" : s.last.safe ? "+50" : "\u22121 \u2665", 60, 47);
    }
  }

  // luzik/public/arcade.mjs
  var extraGames = {
    pit: [
      "Pit stop",
      "Na czas",
      "tire",
      "Dokr\u0119\u0107 20 \u015Brub na czterech ko\u0142ach. Liczy si\u0119 ka\u017Cda sekunda.",
      "Dokr\u0119caj \u015Bruby na krzy\u017C w pod\u015Bwietlanej kolejno\u015Bci. Dotykaj \u015Brub lub u\u017Cyj klawiszy 1\u20135. Po pi\u0119ciu trafieniach zmieniasz ko\u0142o.",
      "Masz 30 sekund. Trafienie daje 30 pkt, pomy\u0142ka zabiera 20 pkt. Za ka\u017Cd\u0105 sekund\u0119 zaoszcz\u0119dzon\u0105 po wymianie czterech k\xF3\u0142 dostajesz 20 pkt."
    ],
    spark: [
      "Iskra",
      "Logika",
      "battery",
      "Obracaj przewody, a\u017C pr\u0105d dotrze do reflektora.",
      "Po\u0142\u0105cz akumulator po lewej z reflektorem po prawej. Kliknij fragment przewodu, \u017Ceby obr\xF3ci\u0107 go o 90\xB0 w prawo. Zielony przew\xF3d jest pod napi\u0119ciem.",
      "Uruchom trzy obwody. Wystarczy jedna ci\u0105g\u0142a droga do reflektora. Na start masz 1000 pkt. Ka\u017Cdy obr\xF3t kosztuje 5 pkt, a za uko\u0144czenie zachowasz co najmniej 100 pkt."
    ],
    code: [
      "Kod zap\u0142onu",
      "Pami\u0119\u0107",
      "key",
      "Powt\xF3rz coraz d\u0142u\u017Csze sekwencje \u015Bwiate\u0142 i d\u017Awi\u0119k\xF3w.",
      "Zapami\u0119taj kolejno\u015B\u0107 b\u0142ysk\xF3w, a potem powt\xF3rz j\u0105 przyciskami lub klawiszami 1\u20134. W ka\u017Cdej rundzie dojdzie jeden sygna\u0142.",
      "Masz dwie szanse. Za pe\u0142n\u0105 sekwencj\u0119 dostajesz 50 pkt i po 10 pkt za ka\u017Cdy sygna\u0142. Ostatni kod ma 10 sygna\u0142\xF3w."
    ],
    parking: [
      "Wyjazd z parkingu",
      "Logika",
      "car",
      "Przesuwaj auta i uwolnij \u017C\xF3\u0142te coup\xE9 z zat\u0142oczonego parkingu.",
      "Przesu\u0144 \u017C\xF3\u0142ty samoch\xF3d do prawej kraw\u0119dzi w miejscu oznaczonym strza\u0142k\u0105. Wybierz auto i u\u017Cyj strza\u0142ek. Mo\u017Cesz te\u017C przeci\u0105ga\u0107 pojazdy wzd\u0142u\u017C ich osi.",
      "Pokonaj trzy parkingi. Zaczynasz z 1000 pkt. Ka\u017Cde przesuni\u0119cie o jedno pole i ka\u017Cdy reset kosztuje 5 pkt. Za uko\u0144czenie zachowasz co najmniej 100 pkt."
    ],
    jump: [
      "Turbo skok",
      "Zr\u0119czno\u015B\u0107",
      "zap",
      "Przeskakuj bariery teren\xF3wk\u0105 i \u0142ap gwiazdy nad tras\u0105.",
      "U\u017Cyj przycisku skoku, spacji lub strza\u0142ki w g\xF3r\u0119. Skocz, gdy bariera znajdzie si\u0119 nad zielon\u0105 lini\u0105. Celuj w \u015Brodek, \u017Ceby z\u0142apa\u0107 gwiazd\u0119.",
      "Na trasie czeka 16 barier. Udany skok daje 50 pkt, a gwiazda kolejne 25 pkt. Po trzech zderzeniach ko\u0144czysz przejazd."
    ],
    lights: [
      "Zielone \u015Bwiat\u0142o",
      "Refleks",
      "flag",
      "Ruszaj na zielonym. Sprawd\u017A czas reakcji w pi\u0119ciu startach.",
      "Poczekaj na zielone \u015Bwiat\u0142o i napis \u201EJed\u017A!\u201D, a potem jak najszybciej naci\u015Bnij gaz lub spacj\u0119. Czas na czerwonym jest losowy.",
      "Masz 5 pr\xF3b. Za ka\u017Cd\u0105 dostajesz 1000 pkt pomniejszone o czas reakcji w milisekundach. Falstart lub reakcja po sekundzie daje 0 pkt."
    ]
  };
  var digits = (code, max) => {
    const n = Number(code.replace(/^(Digit|Numpad)/, ""));
    return n >= 1 && n <= max ? n - 1 : -1;
  };
  var seconds = (ms) => (ms / 1e3).toFixed(2).replace(".", ",") + " s";
  var repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  var hearts = (n) => "\u2665".repeat(n) + "\u2661".repeat(3 - n);
  function mount(game2, stage, config, { tone: tone2, chime: chime2, submit: submit2, keyboard }) {
    let active = true, frame2, delay;
    const actions = [];
    function stop() {
      active = false;
      cancelAnimationFrame(frame2);
      clearTimeout(delay);
    }
    function finish2(summary) {
      if (!active) return;
      stop();
      submit2(actions, summary);
    }
    const later = (ms, fn) => {
      clearTimeout(delay);
      delay = setTimeout(() => {
        if (active) fn();
      }, ms);
    };
    const draw = (fn) => {
      if (active) frame2 = requestAnimationFrame(fn);
    };
    const $ = (selector) => stage.querySelector(selector);
    const layout = (body, hint) => {
      stage.innerHTML = `<div class="stats extra-stats"><b></b><span></span><strong></strong></div>${body}
      <p class="hint">${hint}</p>`;
    };
    const stats = (left, middle, right) => {
      const fields = $(".stats").children;
      [left, middle, right].forEach((value, i) => {
        if (fields[i].textContent !== value) fields[i].textContent = value;
      });
    };
    const countdown2 = (begin) => {
      const overlay = document.createElement("div");
      overlay.className = "count";
      $(".playfield").append(overlay);
      let n = 3;
      function tick() {
        if (n === 0) {
          overlay.remove();
          tone2(880, 0.2);
          begin();
          return;
        }
        overlay.textContent = n--;
        tone2(440);
        later(700, tick);
      }
      tick();
    };
    function trigger(btn, fn, keys2 = ["Space"]) {
      btn.onpointerdown = (e) => {
        if (!btn.disabled && e.button === 0) {
          e.preventDefault();
          fn();
        }
      };
      btn.onclick = (e) => {
        if (e.detail === 0) fn();
      };
      keyboard((key2) => {
        if (!keys2.includes(key2)) return false;
        if (!btn.disabled) fn();
        return true;
      });
    }
    ;
    ({ pit, spark: logic, parking: logic, code, jump, lights })[game2]();
    return stop;
    function pit() {
      layout(`<div class="playfield pit-wheel"><div class="hub">${icon("wrench")}</div>
      ${repeat(5, (i) => `<button class="bolt" style="--angle:${72 * i}deg" disabled>${i + 1}</button>`)}</div>
      <div class="pit-progress">${repeat(4, () => icon("tire"))}</div>
      <div class="target"></div>`, "Kliknij pod\u015Bwietlon\u0105 \u015Brub\u0119 lub naci\u015Bnij jej numer.");
      const state2 = pitstop(config);
      const buttons = [...stage.querySelectorAll(".bolt")];
      const wheels = stage.querySelectorAll(".pit-progress svg");
      const wheel = $(".pit-wheel");
      let start3;
      const elapsed = () => Math.min(pitLimit, Math.floor(performance.now() - start3));
      function render() {
        const n = state2.count, base = n - n % 5;
        const next = config.bolts[n];
        for (const [i, b] of buttons.entries()) {
          b.classList.toggle("tight", config.bolts.slice(base, n).includes(i));
          b.classList.toggle("glow", i === next);
          b.disabled = start3 === void 0 || state2.done;
        }
        wheels.forEach((s, i) => s.classList.toggle("complete", i < Math.floor(n / 5)));
        $(".target").textContent = state2.done ? n === 20 ? "Gotowe!" : "Koniec czasu!" : "\u015Aruba " + (next + 1) + " \xB7 " + n + "/20";
      }
      function hit(index) {
        if (start3 === void 0 || state2.done) return;
        const action = [elapsed(), index];
        const prev = state2.count;
        if (!state2.step(action)) return;
        actions.push(action);
        if (state2.count > prev) {
          tone2(410 + prev % 5 * 90);
          if (state2.count % 5 === 0) chime2(true);
        } else if (!state2.done) {
          wheel.animate([{ filter: "brightness(.5) sepia(1) saturate(8)" }, { filter: "none" }], 180);
          tone2(110, 0.2);
        }
        render();
        if (state2.done) {
          stats(state2.count + "/20", seconds(pitLimit - state2.time), state2.points + " pkt");
          later(550, () => finish2("\u015Aruby: " + state2.count + "/20 \xB7 Pomy\u0142ki: " + state2.misses + " \xB7 Czas: " + seconds(state2.time)));
        }
      }
      buttons.forEach((b, i) => b.onclick = () => hit(i));
      keyboard((key2) => {
        const i = digits(key2, 5);
        if (i < 0) return false;
        hit(i);
        return true;
      });
      function animate() {
        if (state2.done) return;
        const t = elapsed();
        if (t >= pitLimit) return hit(0);
        stats("Ko\u0142o " + (1 + Math.floor(state2.count / 5)) + "/4", seconds(pitLimit - t), state2.points + " pkt");
        draw(animate);
      }
      render();
      stats("Ko\u0142o 1/4", "30,00 s", "0 pkt");
      countdown2(() => {
        start3 = performance.now();
        render();
        animate();
      });
    }
    function logic() {
      const park = game2 === "parking";
      const state2 = puzzle(game2);
      layout(
        park ? `<div class="lot"></div><div class="parking-controls">
        <button class="secondary" id="back"></button><button class="secondary" id="reset">${icon("retry")} Reset</button>
        <button class="secondary" id="forward"></button></div>` : `<div class="circuit"><div class="source">${icon("battery")}</div><div class="tiles"></div>
        <div class="lamp">${icon("zap")}</div></div>`,
        park ? "Wybierz auto i przesu\u0144 je strza\u0142kami. \u017B\xF3\u0142te auto musi dojecha\u0107 do wyjazdu." : "Obracaj przewody, aby po\u0142\u0105czy\u0107 akumulator z reflektorem."
      );
      let selected = 0, locked = false, drag = null;
      function play3(action) {
        if (locked) return false;
        const level = state2.level;
        const board2 = state2.board;
        if (!state2.step(action)) return false;
        actions.push(action);
        if (action === 0 && park) selected = 0;
        const advanced = level !== state2.level;
        locked = advanced;
        if (advanced) {
          chime2(true);
          drag = null;
          render(board2, level);
          $(".hint").textContent = park ? "Wyjazd wolny!" : "Obw\xF3d dzia\u0142a!";
          later(720, () => {
            if (state2.done) return finish2((park ? "Trzy parkingi" : "Trzy obwody") + " \xB7 Liczba ruch\xF3w: " + state2.moves);
            locked = false;
            selected = 0;
            $(".hint").textContent = park ? "Przesu\u0144 \u017C\xF3\u0142te auto do wyjazdu." : "Po\u0142\u0105cz akumulator z reflektorem.";
            render();
          });
        } else {
          tone2(park ? 310 : 550);
          render();
        }
        return true;
      }
      function render(board2 = state2.board, level = state2.level) {
        stats((park ? "Parking " : "Obw\xF3d ") + (level + 1) + "/3", "Ruchy: " + state2.moves, state2.points + " pkt");
        if (park) renderCars(board2);
        else renderWires(board2);
      }
      function renderWires(board2) {
        const { n, source, exit, tiles } = board2;
        const grid = $(".tiles");
        const on = powered(board2);
        grid.style.setProperty("--n", n);
        $(".source").style.top = (Math.floor(source / n) + 0.5) * 100 / n + "%";
        $(".lamp").style.top = (Math.floor(exit / n) + 0.5) * 100 / n + "%";
        $(".lamp").classList.toggle("lit", locked);
        if (grid.children.length !== tiles.length) {
          grid.innerHTML = repeat(tiles.length, (i) => `<button aria-label="Obr\xF3\u0107 przew\xF3d ${i + 1}"></button>`);
          for (const [i, b] of [...grid.children].entries()) b.onclick = () => play3(i);
        }
        tiles.forEach((mask, i) => {
          const b = grid.children[i];
          b.className = on.has(i) ? "powered" : "";
          const ends = ["V0", "H100", "V100", "H0"].filter((_, j) => mask & 1 << j);
          b.innerHTML = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path stroke-width="14" d="M50 50${ends[0]} M50 50${ends[1]}"/>
          <circle cx="50" cy="50" r="13" stroke-width="7" fill="#121727"/></svg>`;
        });
      }
      function renderCars(board2) {
        const lot = $(".lot");
        if (lot.children.length !== board2.length) {
          lot.innerHTML = repeat(board2.length, (i) => `<button class="vehicle" aria-label="${i === 0 ? "\u017B\xF3\u0142te auto" : "Auto " + (i + 1)}">
          <span class="bodywork"></span></button>`);
          [...lot.children].forEach((b, i) => {
            b.onpointerdown = (e) => {
              if (locked || drag) return;
              selected = i;
              render();
              b.setPointerCapture(e.pointerId);
              drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
            };
            b.onlostpointercapture = () => {
              drag = null;
            };
            b.onpointermove = (e) => {
              if (!drag || e.pointerId !== drag.id || locked) return;
              const axis = state2.board[selected].stride === 1 ? "x" : "y";
              const diff = (axis === "x" ? e.clientX : e.clientY) - drag[axis];
              const unit = lot.clientWidth / 6;
              if (Math.abs(diff) < unit * 0.6) return;
              const dir = Math.sign(diff);
              if (play3(dir * (selected + 1)) && drag) drag[axis] += dir * unit;
            };
            b.onclick = (e) => {
              if (!locked && e.detail === 0) {
                selected = i;
                render();
              }
            };
          });
        }
        board2.forEach(({ cell, stride, length }, i) => {
          const b = lot.children[i];
          b.classList.toggle("vertical", stride === 6);
          b.setAttribute("aria-pressed", selected === i);
          Object.assign(b.style, {
            left: cell % 6 * 100 / 6 + "%",
            top: Math.floor(cell / 6) * 100 / 6 + "%",
            width: (stride === 1 ? length : 1) * 100 / 6 + "%",
            height: (stride === 6 ? length : 1) * 100 / 6 + "%"
          });
        });
        const vertical = board2[selected].stride === 6;
        for (const [dir, button2] of [[-1, $("#back")], [1, $("#forward")]]) {
          button2.innerHTML = icon(dir === 1 ? "right" : "left");
          button2.classList.toggle("updown", vertical);
          button2.disabled = locked || !canMove(board2, selected, dir);
          button2.setAttribute("aria-label", vertical ? dir === 1 ? "W d\xF3\u0142" : "W g\xF3r\u0119" : dir === 1 ? "W prawo" : "W lewo");
          button2.onclick = () => play3(dir * (selected + 1));
        }
        $("#reset").onclick = () => play3(0);
      }
      if (park) keyboard((key2) => {
        if (locked) return false;
        const dirs = state2.board[selected].stride === 1 ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
        if (!dirs.includes(key2)) return false;
        play3((dirs.indexOf(key2) === 0 ? -1 : 1) * (selected + 1));
        return true;
      });
      render();
    }
    function code() {
      const state2 = ignition(config);
      const notes = [330, 416, 494, 660];
      layout(
        `<div class="target" aria-live="polite"></div><div class="pattern"></div>
      <div class="keypad">${repeat(4, (i) => `<button disabled>${icon(["zap", "oil", "fuel", "key"][i])}<b>${i + 1}</b></button>`)}</div>`,
        "Zapami\u0119taj b\u0142yski. Powt\xF3rz kod przyciskami lub cyframi 1\u20134."
      );
      const pads = stage.querySelectorAll(".keypad button");
      const message = $(".target");
      let ready2 = false;
      function update() {
        stats("Kod " + Math.min(8, state2.rounds + 1) + "/8", "\u2665".repeat(state2.lives) + "\u2661".repeat(2 - state2.lives), state2.points + " pkt");
        $(".pattern").innerHTML = repeat(Math.min(state2.size, 10), (i) => `<i class="${i < state2.index ? "ok" : ""}"></i>`);
        pads.forEach((b) => b.disabled = !ready2);
      }
      function flash(i) {
        pads[i].getAnimations().forEach((a) => a.cancel());
        const color = getComputedStyle(pads[i]).color;
        const lit = { backgroundColor: color, borderColor: color, color: "#0b1021", boxShadow: "0 0 24px " + color };
        pads[i].animate([
          lit,
          { ...lit, offset: 0.65 },
          { backgroundColor: "#181c35", color, borderColor: color, boxShadow: "none" }
        ], 310);
        tone2(notes[i], 0.24);
      }
      function demo() {
        message.textContent = "Zapami\u0119taj kolejno\u015B\u0107";
        ready2 = false;
        update();
        let i = 0;
        function show() {
          if (i === state2.size) {
            ready2 = true;
            message.textContent = "Twoja kolej";
            update();
            return;
          }
          flash(config.sequence[i++]);
          later(615 - state2.rounds * 23, show);
        }
        later(650, show);
      }
      function press(i) {
        if (!ready2 || !state2.step(i)) return;
        actions.push(i);
        flash(i);
        if (state2.index === 0) {
          ready2 = false;
          message.textContent = state2.correct ? "Kod przyj\u0119ty!" : state2.done ? "Blokada zap\u0142onu" : "Pomy\u0142ka! Spr\xF3buj ponownie";
          chime2(state2.correct);
          later(900, () => state2.done ? finish2("Poprawne sekwencje: " + state2.rounds + " / 8") : demo());
        }
        update();
      }
      pads.forEach((b, i) => b.onclick = () => press(i));
      keyboard((key2) => {
        const i = digits(key2, 4);
        if (i < 0) return false;
        press(i);
        return true;
      });
      demo();
    }
    function lights() {
      const state2 = launches(config);
      layout(`<div class="startbox"><div class="signal">${repeat(5, () => "<i></i>")}</div>
      <div class="target" aria-live="polite"></div></div><div class="times"></div>
      <button class="primary" id="gas">Gaz ${icon("flag")}</button>`, "Naci\u015Bnij gaz lub spacj\u0119, gdy zapali si\u0119 zielone \u015Bwiat\u0142o.");
      const msg = $(".target"), button2 = $("#gas"), box = $(".startbox");
      let start3, wait, greenAt;
      function statsLine() {
        stats("Start " + Math.min(5, state2.times.length + 1) + "/5", "", state2.points + " pkt");
        $(".times").innerHTML = repeat(5, (i) => {
          const ms = state2.times[i];
          return `<b>${ms === void 0 ? "\u2014" : ms < 0 ? "FS" : ms === launchLimit ? "Czas!" : ms + " ms"}</b>`;
        });
      }
      function begin() {
        statsLine();
        wait = config.waits[state2.times.length];
        greenAt = null;
        start3 = performance.now();
        msg.textContent = "Czekaj\u2026";
        box.className = "startbox red";
        button2.disabled = false;
        later(wait, () => {
          greenAt = performance.now();
          box.className = "startbox green";
          msg.textContent = "Jed\u017A!";
          tone2(880, 0.14);
          later(launchLimit, () => press(true));
        });
      }
      function press(timeout = false) {
        if (button2.disabled) return;
        button2.disabled = true;
        const now = performance.now();
        const elapsed = greenAt === null ? Math.min(wait - 1, Math.floor(now - start3)) : wait + (timeout ? launchLimit : Math.min(launchLimit, Math.floor(now - greenAt)));
        state2.step(elapsed);
        actions.push(elapsed);
        const ms = elapsed - wait;
        box.className = "startbox";
        msg.textContent = ms < 0 ? "Falstart!" : ms === launchLimit ? "Za p\xF3\u017Ano!" : ms + " ms";
        chime2(ms >= 0 && ms < 1e3);
        statsLine();
        later(1150, () => {
          if (!state2.done) return begin();
          const valid2 = state2.times.filter((t) => t >= 0 && t < launchLimit);
          finish2((valid2.length ? "Najlepszy czas: " + Math.min(...valid2) + " ms" : "Brak wa\u017Cnego czasu") + " \xB7 Falstarty: " + state2.times.filter((t) => t < 0).length);
        });
      }
      trigger(button2, press);
      begin();
    }
    function jump() {
      layout(
        `<div class="playfield desert"><canvas width="440" height="290" aria-label="Teren\xF3wka na pustyni"></canvas></div>
      <button id="jump" class="primary" disabled>Skok ${icon("zap")}</button>`,
        "Skacz, gdy bariera jest nad zielon\u0105 lini\u0105. U\u017Cyj przycisku, spacji lub \u2191."
      );
      const ctx = $("canvas").getContext("2d"), btn = $("#jump");
      let start3, last;
      const elapsed = () => Math.floor(performance.now() - start3);
      function paint(t) {
        const s = flight(config, actions, t);
        stats(hearts(s.lives), Math.ceil((jumpLimit - s.time) / 1e3) + " s", s.points + " pkt");
        drawDesert(ctx, config.gates, actions, s);
        if (s.last && last !== s.last.gate) chime2(s.last.safe);
        last = s.last?.gate;
        return s;
      }
      function animate() {
        const s = paint(elapsed());
        if (s.done) {
          btn.disabled = true;
          later(700, () => finish2("Pokonane bariery: " + s.clear + "/16 \xB7 Gwiazdy: " + s.stars));
        } else draw(animate);
      }
      trigger(btn, () => {
        const t = elapsed();
        if (t - (actions.at(-1) ?? -airTime) < airTime || flight(config, actions, t).done) return;
        actions.push(t);
        tone2(370, 0.09);
        tone2(610, 0.12, 0.06);
      }, ["Space", "ArrowUp"]);
      paint(0);
      countdown2(() => {
        start3 = performance.now();
        btn.disabled = false;
        animate();
      });
    }
  }

  // luzik/public/rules.mjs
  function shift(gear, ms) {
    const rpm = Math.min(8e3, Math.round(1e3 + ms * gear.rate));
    const error = rpm - gear.target;
    const points = Math.max(0, Math.round(100 - Math.max(0, Math.abs(error) - 85) / 17));
    return { rpm, points, message: points === 100 ? "Idealnie!" : points >= 80 ? "\u015Awietnie!" : error < 0 ? "Za wcze\u015Bnie" : "Za p\xF3\u017Ano" };
  }
  var finish = 3e4;
  var playerY = 319;
  var rowY = (row, t) => playerY + (t - row.time) * row.speed;
  function drive(track, actions, t) {
    let lane = 1, lives = 3, points = 0, bolts = 0, last = null, start3 = 0;
    const passed = /* @__PURE__ */ new Set();
    for (const [end, direction] of [...actions, [Math.min(t, finish), 0]]) {
      for (const row of track) {
        if (passed.has(row) || start3 > row.time + 41 / row.speed) continue;
        const hit = row.cars.includes(lane);
        if (!hit && row.bolt !== lane) continue;
        const at = Math.max(start3, row.time - (hit ? 41 : 31) / row.speed);
        if (at > end || !hit && at > row.time + 31 / row.speed) continue;
        passed.add(row);
        last = { at, hit };
        if (hit) lives--;
        else bolts++;
        if (!lives) break;
      }
      start3 = end;
      if (!lives) break;
      lane += direction;
    }
    const elapsed = lives ? Math.min(finish, t) : last.at;
    points = Math.floor(elapsed / 100) + bolts * 25;
    return { lane, lives, points, bolts, last, passed, elapsed, done: !lives || elapsed >= finish };
  }

  // luzik/public/canvas.mjs
  var cyan = "#33ffcf";
  var orange = "#ffab54";
  var pink = "#ff528c";
  function drawDial(c, rpm, target) {
    const dark = "#0a0c1a";
    c.fillStyle = dark;
    c.fillRect(0, 0, 720, 450);
    c.save();
    c.translate(360, 315);
    const angle = (value) => Math.PI * (1.12 * value / 8e3 - 0.06) + Math.PI;
    function arc(start3, end, r, w, color) {
      c.beginPath();
      c.arc(0, 0, r, angle(start3), angle(end));
      c.lineWidth = w;
      c.strokeStyle = color;
      c.stroke();
    }
    arc(0, 8e3, 259, 43, "#242840");
    arc(7e3, 8e3, 259, 43, "#dc3c5a");
    arc(0, rpm, 230, 5, orange);
    arc(target - 425, target + 425, 259, 43, cyan);
    arc(target - 85, target + 85, 259, 43, "white");
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (let i = 0; i <= 40; i++) {
      const a = angle(i * 200);
      c.save();
      c.rotate(a);
      c.fillStyle = Math.abs(target - i * 200) < 425 ? dark : "#ecedff";
      c.fillRect(i % 5 ? 265 : 242, -2, i % 5 ? 12 : 35, 4);
      c.restore();
      if (i % 5 === 0) {
        c.font = "bold 34px monospace";
        c.fillStyle = i >= 35 ? pink : "white";
        c.fillText(i / 5, 201 * Math.cos(a), 201 * Math.sin(a));
      }
    }
    c.save();
    c.rotate(angle(rpm));
    c.shadowBlur = 15;
    c.shadowColor = orange;
    c.fillStyle = orange;
    c.beginPath();
    c.moveTo(-26, -9);
    c.lineTo(279, 0);
    c.lineTo(-26, 9);
    c.fill();
    c.restore();
    c.fillStyle = "#504667";
    c.beginPath();
    c.arc(0, 0, 26, 0, 2 * Math.PI);
    c.fill();
    c.fillStyle = Math.abs(target - rpm) <= 425 ? cyan : "white";
    c.font = "bold 54px monospace";
    c.fillText(rpm, 0, 75);
    c.font = "22px monospace";
    c.fillStyle = "#9ea4bd";
    c.fillText("OBR./MIN", 0, 114);
    c.restore();
  }
  function car(c, x, y, color, player = false) {
    function block(x2, y2, w, h, fill) {
      c.fillStyle = fill;
      c.fillRect(x2, y2, w, h);
    }
    c.save();
    c.translate(x - 16, Math.round(y) - 24);
    const black = "#080822";
    block(1, 4, 30, 44, black);
    block(5, 0, 22, 47, color);
    block(3, 3, 26, 42, color);
    block(6, 1, 6, 3, "white");
    block(20, 1, 6, 3, "white");
    block(5, 7, 2, 31, "#fff6");
    block(25, 7, 2, 31, "#08073866");
    block(0, 18, 32, 4, color);
    block(6, 13, 20, 24, black);
    block(8, 14, 16, 5, "#473878");
    block(9, 15, 7, 2, "#ac8cf5");
    block(8, 21, 16, 11, color);
    block(10, 21, 12, 2, "#fff8");
    block(3, 42, 26, 4, black);
    block(4, 43, 8, 2, "#ff154a");
    block(20, 43, 8, 2, "#ff154a");
    if (player) {
      block(1, 38, 30, 3, black);
      block(2, 38, 28, 1, "white");
      for (const i of [6, 21]) {
        block(i, 47, 5, 12, "#fd208b");
        block(i + 1, 47, 3, 8, "#fff7b2");
      }
    }
    c.restore();
  }
  var laneX = (l) => 80 + l * 80;
  function drawTrack(c, track, s) {
    const t = s.elapsed, offset = Math.floor(t * 0.34);
    c.fillStyle = "#100c29";
    c.fillRect(0, 0, 320, 390);
    c.fillStyle = "#262144";
    c.fillRect(39, 0, 242, 390);
    for (const x of [36, 281]) {
      c.fillStyle = "#9a69fe";
      c.fillRect(x, 0, 3, 390);
      for (let i = -60 + offset % 60; i < 400; i += 60) {
        c.fillStyle = "#efcaff";
        c.fillRect(x, i, 3, 32);
        c.fillStyle = "#aca3db";
        c.fillRect(x === 36 ? 119 : 199, i, 2, 32);
        for (let j = 0; j < 3; j++) {
          c.fillStyle = ["#38216c", "#251653", "#4d2d79"][j];
          const pos = (x === 36 ? 0 : 290) + j * 10;
          c.fillRect(pos, i, 8, 54);
          c.fillStyle = j % 2 ? pink : "#8748cf";
          c.fillRect(pos + 2, i + 3, 4, j % 2 ? 19 : 8);
        }
      }
    }
    track.forEach((row, i) => {
      const y = rowY(row, t);
      if (y < -30 || y > 420) return;
      const passed = s.passed.has(row);
      if (!passed) {
        c.save();
        c.translate(laneX(row.bolt), Math.round(y));
        c.fillStyle = "#ffae30";
        c.fillRect(-10, -10, 20, 20);
        c.fillStyle = "#fffb94";
        c.fillRect(-8, -12, 16, 24);
        c.fillStyle = "#a34319";
        c.fill(new Path2D("M2 -10 L-6 2 H-1 L-3 10 L7 -2 H2 Z"));
        c.restore();
      }
      for (const l of row.cars) {
        if (passed && s.last?.hit && l === s.lane) continue;
        car(c, laneX(l), y, ["#f8aa4e", "#9f80fa", "#e5e8ff"][i % 3]);
      }
    });
    car(c, laneX(s.lane), playerY, cyan, true);
    if (s.last && t - s.last.at < 350) {
      const hit = s.last.hit;
      c.fillStyle = hit ? "#ff346228" : "#5affca12";
      c.fillRect(0, 0, 320, 390);
      c.font = "bold 22px monospace";
      c.textAlign = "center";
      c.fillStyle = hit ? pink : cyan;
      c.fillText(hit ? "\u22121 \u2665" : "+25", laneX(s.lane), 267);
    }
  }

  // luzik/questions.mjs
  var theory = [
    [1, "Co oznacza skr\xF3t ABS?", "Uk\u0142ad zapobiegaj\u0105cy blokowaniu k\xF3\u0142 przy hamowaniu", "Automatyczn\u0105 blokad\u0119 skrzyni bieg\xF3w", "Aktywne sterowanie amortyzatorami", "Asystenta zmiany pasa", "ABS moduluje ci\u015Bnienie hamowania, pomagaj\u0105c zachowa\u0107 sterowno\u015B\u0107."],
    [2, "Ile styk\xF3w ma standardowe gniazdo diagnostyczne OBD-II w samochodzie osobowym?", "16", "12", "14", "20", "Z\u0142\u0105cze typu A zgodne z SAE J1962 ma dwa rz\u0119dy po osiem styk\xF3w."],
    [3, "Co m\xF3wi kod P0302 w silniku benzynowym?", "Wykryto wypadanie zap\u0142onu w cylindrze 2", "Uszkodzi\u0142a si\u0119 druga sonda lambda", "Wtryskiwacz 2 ma zwarcie do masy", "Ci\u015Bnienie paliwa jest zbyt niskie", "Kod wskazuje cylinder. Przyczyny mog\u0105 le\u017Ce\u0107 w zap\u0142onie, zasilaniu paliwem lub mechanice."],
    [3, "Co opisuje parametr STFT w sterowniku silnika benzynowego?", "Bie\u017C\u0105c\u0105 kr\xF3tkoterminow\u0105 korekt\u0119 dawki paliwa", "Temperatur\u0119 paliwa przed rozruchem", "D\u0142ugoterminow\u0105 korekt\u0119 k\u0105ta zap\u0142onu", "Stopie\u0144 nape\u0142nienia filtra cz\u0105stek", "STFT pokazuje, jak sterownik na bie\u017C\u0105co koryguje dawk\u0119 na podstawie sygna\u0142u sondy."],
    [3, "Co oznacza wsp\xF3\u0142czynnik lambda wi\u0119kszy od 1 w mieszance paliwowo-powietrznej?", "Nadmiar powietrza w stosunku do ilo\u015Bci stechiometrycznej", "Mieszank\u0119 bogat\u0105", "Mieszank\u0119 dok\u0142adnie stechiometryczn\u0105", "Zbyt wysokie ci\u015Bnienie spr\u0119\u017Cania", "Lambda to stosunek rzeczywistej ilo\u015Bci powietrza do ilo\u015Bci potrzebnej do pe\u0142nego spalenia paliwa."],
    [3, "Jak\u0105 wielko\u015B\u0107 mierzy czujnik MAP?", "Ci\u015Bnienie bezwzgl\u0119dne w kolektorze dolotowym", "Masowy przep\u0142yw powietrza", "Ci\u015Bnienie r\xF3\u017Cnicowe na filtrze DPF", "Po\u0142o\u017Cenie przepustnicy", "MAP odnosi ci\u015Bnienie w kolektorze do pr\xF3\u017Cni. Przep\u0142yw masowy mierzy MAF."],
    [3, "Po co sterownik zapisuje tzw. zamro\u017Con\u0105 ramk\u0119 (freeze frame)?", "Aby zachowa\u0107 parametry pracy z chwili wykrycia usterki", "Aby zablokowa\u0107 kasowanie b\u0142\u0119d\xF3w", "Aby zapisa\u0107 przebieg ca\u0142ej podr\xF3\u017Cy", "Aby wykona\u0107 kopi\u0119 oprogramowania ECU", "Obroty, temperatura i obci\u0105\u017Cenie z ramki pomagaj\u0105 odtworzy\u0107 warunki wyst\u0105pienia b\u0142\u0119du."],
    [3, "Dlaczego przewody CAN-H i CAN-L zwykle tworz\u0105 skr\u0119tk\u0119?", "Aby ograniczy\u0107 wp\u0142yw zak\u0142\xF3ce\u0144 na sygna\u0142 r\xF3\u017Cnicowy", "Aby podnie\u015B\u0107 napi\u0119cie zasilania modu\u0142\xF3w", "Aby zast\u0105pi\u0107 rezystory ko\u0144cowe", "Aby obni\u017Cy\u0107 pr\u0105d rozrusznika", "Skr\u0119cenie \u017Cy\u0142 sprzyja podobnemu oddzia\u0142ywaniu zak\u0142\xF3ce\u0144 na oba przewody. Odbiornik mierzy r\xF3\u017Cnic\u0119 napi\u0119\u0107."],
    [3, "Jak\u0105 funkcj\u0119 pe\u0142ni zaw\xF3r EGR podczas pracy silnika?", "Kieruje cz\u0119\u015B\u0107 spalin do dolotu, ograniczaj\u0105c powstawanie NO\u2093", "Usuwa popi\xF3\u0142 z filtra DPF", "Steruje ci\u015Bnieniem oleju", "Odpowietrza zbiornik paliwa", "Recyrkulacja spalin obni\u017Ca szczytow\u0105 temperatur\u0119 spalania i emisj\u0119 tlenk\xF3w azotu."],
    [3, "Kt\xF3ra substancja pozostaje w filtrze DPF nawet po skutecznym wypaleniu sadzy?", "Popi\xF3\u0142 mineralny", "Ca\u0142a zgromadzona sadza", "Wy\u0142\u0105cznie ciek\u0142y olej nap\u0119dowy", "Skroplona para wodna", "Popi\xF3\u0142 z dodatk\xF3w do oleju i innych \u017Ar\xF3de\u0142 gromadzi si\u0119 w filtrze mimo regeneracji."],
    [3, "Jak zmienia si\u0119 rezystancja sprawnego termistora NTC, gdy ro\u015Bnie temperatura?", "Maleje", "Ro\u015Bnie", "Pozostaje sta\u0142a", "Spada skokowo do zera przy 90\xB0C", "NTC oznacza ujemny wsp\xF3\u0142czynnik temperaturowy rezystancji."],
    [3, "Co wykrywa piezoelektryczny czujnik spalania stukowego?", "Drgania bloku silnika", "Sk\u0142ad chemiczny spalin", "Spadek ci\u015Bnienia w oponie", "Pr\u0105d wt\xF3rny cewki zap\u0142onowej", "Sterownik analizuje drgania w wybranym pa\u015Bmie i mo\u017Ce op\xF3\u017Ani\u0107 zap\u0142on."],
    [3, "Co oznacza litera U na pocz\u0105tku kodu usterki OBD-II?", "Komunikacj\u0119 sieciow\u0105 lub integracj\u0119 pojazdu", "Uk\u0142ad nap\u0119dowy", "Podwozie", "Nadwozie", "Kody U dotycz\u0105 sieci i integracji, P nap\u0119du, C podwozia, a B nadwozia."],
    [3, "Dlaczego spadek napi\u0119cia na przewodzie sprawdza si\u0119 pod obci\u0105\u017Ceniem?", "Pr\u0105d ujawnia dodatkow\u0105 rezystancj\u0119 po\u0142\u0105czenia", "Obci\u0105\u017Cenie usuwa korozj\u0119 styk\xF3w", "Woltomierz wtedy mierzy pojemno\u015B\u0107", "Napi\u0119cie zawsze spada wtedy do zera", "Z prawa Ohma wynika, \u017Ce przy ma\u0142ym pr\u0105dzie nawet wadliwe po\u0142\u0105czenie mo\u017Ce da\u0107 znikomy spadek napi\u0119cia."],
    [3, "Do czego s\u0142u\u017Cy czujnik CKP?", "Do okre\u015Blania po\u0142o\u017Cenia i pr\u0119dko\u015Bci wa\u0142u korbowego", "Do pomiaru temperatury katalizatora", "Do pomiaru ci\u015Bnienia w skrzyni korbowej", "Do wyznaczania po\u0142o\u017Cenia peda\u0142u sprz\u0119g\u0142a", "Sygna\u0142 CKP jest podstaw\u0105 synchronizacji wtrysku oraz zap\u0142onu."],
    [3, "Co oznacza status \u201Eniegotowy\u201D danego monitora OBD po skasowaniu kod\xF3w?", "Test nie zosta\u0142 jeszcze uko\u0144czony", "Cz\u0119\u015B\u0107 na pewno jest uszkodzona", "Test zako\u0144czy\u0142 si\u0119 pomy\u015Blnie", "Sterownik wymaga wymiany", "Cz\u0119\u015B\u0107 monitor\xF3w wymaga okre\u015Blonych warunk\xF3w jazdy, zanim zako\u0144czy test."]
  ];
  var practice = [
    [2, "Podczas jazdy zapala si\u0119 czerwona kontrolka ci\u015Bnienia oleju. Co robisz najpierw?", "Zatrzymuj\u0119 si\u0119 bezpiecznie i wy\u0142\u0105czam silnik", "Zwi\u0119kszam obroty na minut\u0119", "Jad\u0119 powoli do najbli\u017Cszego warsztatu", "Kasuj\u0119 komunikat i kontynuuj\u0119 jazd\u0119", "Utrata ci\u015Bnienia mo\u017Ce szybko zatrze\u0107 silnik. Przed ponownym rozruchem trzeba wyja\u015Bni\u0107 przyczyn\u0119."],
    [3, "Po nocy przy 18\xB0C czujnik powietrza pokazuje 17\xB0C, a p\u0142ynu ch\u0142odz\u0105cego \u221240\xB0C. Co sprawdzisz najpierw?", "Wtyczk\u0119 i ci\u0105g\u0142o\u015B\u0107 obwodu czujnika p\u0142ynu", "Dro\u017Cno\u015B\u0107 ch\u0142odnicy", "Stan wirnika pompy wody", "Pr\xF3g otwarcia termostatu", "Skrajnie niska warto\u015B\u0107 przy zimnym silniku cz\u0119sto wskazuje na przerw\u0119 w obwodzie czujnika NTC."],
    [3, "Silnik benzynowy ma STFT +24% na biegu ja\u0142owym i +3% przy 2500 obr./min bez obci\u0105\u017Cenia. Co sprawdzisz najpierw?", "Szczelno\u015B\u0107 dolotu za przep\u0142ywomierzem", "Poziom oleju w skrzyni", "Szczelno\u015B\u0107 termostatu", "Wywa\u017Cenie ko\u0142a zamachowego", "Niemierzone powietrze ma szczeg\xF3lnie du\u017Cy udzia\u0142 w ca\u0142ym przep\u0142ywie przy zamkni\u0119tej przepustnicy."],
    [3, "Masz P0301. Po zamianie samych cewek mi\u0119dzy cylindrami 1 i 3 wraca wy\u0142\u0105cznie P0303. Co podejrzewasz?", "Cewk\u0119 przeniesion\u0105 z cylindra 1", "Wtryskiwacz cylindra 1", "Nieszczelny zaw\xF3r cylindra 3", "\u015Awiec\u0119 cylindra 1", "Wypadanie zap\u0142onu przenios\u0142o si\u0119 wraz z cewk\u0105. Warto potwierdzi\u0107 wynik powt\xF3rnym testem."],
    [3, "Podczas rozruchu mi\u0119dzy minusem akumulatora a blokiem silnika mierzysz 1,8 V. Gdzie szuka\u0107 problemu?", "Na przewodzie masowym i jego po\u0142\u0105czeniach", "W czujniku temperatury dolotu", "W obwodzie \u015Bwiate\u0142 stopu", "Na pasku rozrz\u0105du", "Tak du\u017Cy spadek napi\u0119cia w torze masy sugeruje nadmiern\u0105 rezystancj\u0119 przewodu lub styk\xF3w."],
    [3, "Od\u0142\u0105czona od zasilania magistrala HS-CAN ma mie\u0107 dwa terminatory po 120 \u03A9 r\xF3wnolegle. Mierzysz 120 \u03A9 mi\u0119dzy H i L. Co to sugeruje?", "Brak po\u0142\u0105czenia z jednym terminatorem", "Oba terminatory s\u0105 po\u0142\u0105czone prawid\u0142owo", "Zwarcie H z L", "Do\u0142\u0105czono trzeci terminator 120 \u03A9", "Dwa rezystory 120 \u03A9 r\xF3wnolegle daj\u0105 60 \u03A9. Wynik 120 \u03A9 pasuje do jednego czynnego zako\u0144czenia."],
    [3, "Rozrusznik obraca silnik, ale tester przez ca\u0142y rozruch pokazuje 0 obr./min. Co sprawdzisz w pierwszej kolejno\u015Bci?", "Sygna\u0142 CKP i jego obw\xF3d", "Adaptacj\u0119 szyb", "Ci\u015Bnienie w klimatyzacji", "Sprawno\u015B\u0107 sondy za katalizatorem", "Brak odczytu obrot\xF3w uzasadnia weryfikacj\u0119 sygna\u0142u wa\u0142u, przewod\xF3w i ko\u0142a sygna\u0142owego."],
    [3, "Podczas jazdy na wprost trzy ko\u0142a wskazuj\u0105 40 km/h, a lewe tylne okresowo 0 km/h. Od czego zaczniesz?", "Od czujnika, wi\u0105zki i pier\u015Bcienia lewego tylnego ko\u0142a", "Od wymiany pompy ABS", "Od adaptacji przepustnicy", "Od regulacji hamulca przedniego", "Zanik sygna\u0142u jednego ko\u0142a zaw\u0119\u017Ca obszar poszukiwa\u0144 do jego toru pomiarowego."],
    [3, "Zap\u0142on w\u0142\u0105czony, silnik od dawna nie pracuje. BARO wynosi 100 kPa, a MAP 36 kPa. Co zweryfikujesz?", "Odczyt MAP, jego kana\u0142 ci\u015Bnienia i obw\xF3d", "Sprawno\u015B\u0107 do\u0142adowania podczas postoju", "Stopie\u0144 zu\u017Cycia sprz\u0119g\u0142a", "Ci\u015Bnienie w oponach", "Po wyr\xF3wnaniu ci\u015Bnie\u0144 MAP powinien by\u0107 zbli\u017Cony do lokalnego ci\u015Bnienia atmosferycznego."],
    [3, "W pr\xF3bie szczelno\u015Bci cylindra w GMP suwu spr\u0119\u017Cania s\u0142ycha\u0107 silny szum z ko\u0144c\xF3wki wydechu. Co jest najbardziej prawdopodobne?", "Nieszczelny zaw\xF3r wydechowy", "Nieszczelny zaw\xF3r dolotowy", "Nieszczelno\u015B\u0107 wy\u0142\u0105cznie pier\u015Bcieni t\u0142okowych", "P\u0119kni\u0119cie ch\u0142odnicy", "Droga ucieczki powietrza do wydechu prowadzi przez zaw\xF3r wydechowy."],
    [3, "Wr\xF3ci\u0142 kod P0420. Przed tyln\u0105 sond\u0105 wida\u0107 \u015Blady przedmuchu spalin. Co zrobisz przed ocen\u0105 katalizatora?", "Uszczelni\u0119 wydech i powt\xF3rz\u0119 test monitora", "Wymieni\u0119 katalizator bez dalszych pomiar\xF3w", "Od\u0142\u0105cz\u0119 tyln\u0105 sond\u0119", "Skasuj\u0119 b\u0142\u0119dy i uznam napraw\u0119 za zako\u0144czon\u0105", "Powietrze zasysane przez nieszczelno\u015B\u0107 mo\u017Ce zaburzy\u0107 pomiar tlenu i ocen\u0119 sprawno\u015Bci katalizatora."],
    [3, "Dwa czujniki zasilane z tej samej linii 5 V nie dzia\u0142aj\u0105. Po od\u0142\u0105czeniu jednego napi\u0119cie wraca z 0,3 V do 5 V. Co podejrzewasz?", "Zwarcie w od\u0142\u0105czonym czujniku lub jego z\u0142\u0105czu", "Za wysokie ci\u015Bnienie paliwa", "Przerw\u0119 na wszystkich masach pojazdu", "Zbyt nisk\u0105 temperatur\u0119 oleju", "Od\u0142\u0105czenie podejrzanego elementu odci\u0105\u017Cy\u0142o lini\u0119. Przed wymian\u0105 trzeba sprawdzi\u0107 tak\u017Ce z\u0142\u0105cze."],
    [3, "Przy wy\u0142\u0105czonym silniku czujnik r\xF3\u017Cnicy ci\u015Bnie\u0144 DPF stale wskazuje 18 kPa. Jaki test wykonasz przed decyzj\u0105 o regeneracji?", "Sprawdz\u0119 przewody pomiarowe i punkt zerowy czujnika", "Uruchomi\u0119 wypalanie bez sprawdze\u0144", "Wymieni\u0119 turbin\u0119", "Zwi\u0119ksz\u0119 dawk\u0119 paliwa", "Bez przep\u0142ywu spalin r\xF3\u017Cnica ci\u015Bnie\u0144 powinna by\u0107 bliska zeru. B\u0142\u0119dny odczyt mo\u017Ce pozorowa\u0107 zapchanie."],
    [3, "Silnik ga\u015Bnie na u\u0142amek sekundy. Podejrzewasz kr\xF3tki zanik sygna\u0142u wa\u0142u, kt\xF3rego nie wida\u0107 w wolnym podgl\u0105dzie OBD. Czego u\u017Cyjesz?", "Oscyloskopu z rejestracj\u0105 sygna\u0142u CKP", "Manometru do oleju", "Omomierza na pracuj\u0105cym obwodzie", "Testera p\u0142ynu ch\u0142odniczego", "Oscyloskop pozwala zarejestrowa\u0107 przebieg i wychwyci\u0107 kr\xF3tkie zaniki impuls\xF3w."],
    [3, "Po zamkni\u0119ciu auta pob\xF3r wynosi 1,2 A. Producent podaje, \u017Ce modu\u0142y zasypiaj\u0105 po 35 minutach. Kiedy ocenisz pr\u0105d spoczynkowy?", "Po u\u015Bpieniu modu\u0142\xF3w, bez wybudzania auta", "Natychmiast po zamkni\u0119ciu drzwi", "Przy w\u0142\u0105czonym zap\u0142onie", "W trakcie rozruchu", "Do czasu przej\u015Bcia w stan u\u015Bpienia modu\u0142y mog\u0105 pobiera\u0107 znacznie wi\u0119kszy pr\u0105d."],
    [3, "Silnik turbo pod obci\u0105\u017Ceniem ma zbyt niskie do\u0142adowanie. S\u0142ycha\u0107 syk, a przy \u0142\u0105czeniu intercoolera wida\u0107 mg\u0142\u0119 olejow\u0105. Co sprawdzisz najpierw?", "Szczelno\u015B\u0107 przewod\xF3w do\u0142adowania i intercoolera", "Ustawienie geometrii k\xF3\u0142", "Stan szczotek rozrusznika", "Dzia\u0142anie czujnika deszczu", "Syk i \u015Blady oleju przy z\u0142\u0105czu uzasadniaj\u0105 pr\xF3b\u0119 szczelno\u015Bci zgodnie z procedur\u0105 producenta."]
  ];

  // luzik/public/local.mjs
  var randomInt = (a, b) => b === void 0 ? Math.floor(Math.random() * a) : a + Math.floor(Math.random() * (b - a));
  var roundNumber = 0;
  var randomUUID = () => ++roundNumber;
  var runs = /* @__PURE__ */ new Map();
  var games = ["quiz", "shift", "memory", "race", ...additions];
  function check(ok, msg = "Nieprawid\u0142owe dane.", status = 400) {
    if (!ok) throw Object.assign(new Error(msg), { status });
  }
  function shuffle(values) {
    const a = [...values];
    for (let n = a.length; n > 1; n--) {
      const j = randomInt(n);
      [a[j], a[n - 1]] = [a[n - 1], a[j]];
    }
    return a;
  }
  function start(game2, player) {
    check(games.includes(game2));
    runs.clear();
    const id = randomUUID();
    const run2 = { player, game: game2, start: Date.now(), touched: Date.now(), points: 0, turn: 0 };
    const out = { id };
    if (game2 === "quiz") {
      run2.answers = [];
      out.questions = [...shuffle(theory), ...shuffle(practice)].map(([points, text, a, b, c, d, why]) => {
        const options = shuffle([a, b, c, d]);
        run2.answers.push({ correct: options.indexOf(a), why, points });
        return { points, text, options };
      });
    } else if (game2 === "memory") {
      run2.deck = shuffle(Array.from({ length: 16 }, (_, i) => i % 8));
      run2.pairs = 0;
      run2.open = null;
    } else if (game2 === "shift") {
      out.gears = run2.gears = Array.from({ length: 5 }, (_, i) => ({
        target: randomInt(51, 69) * 100,
        rate: 2.5 + i * 0.55 + randomInt(5) / 10
      }));
    } else if (additions.includes(game2)) {
      out.config = run2.config = challenge(game2, randomInt);
    } else {
      out.track = run2.track = [];
      for (let time = 1800; time < 29700; time += Math.round(1150 - time / 60)) {
        const [bolt, x, y] = shuffle([0, 1, 2]);
        run2.track.push({ time, bolt, cars: time > 8500 && randomInt(2) ? [x, y] : [x], speed: 0.23 + time / 18e4 });
      }
    }
    runs.set(id, run2);
    return out;
  }
  function play(run2, body) {
    const key2 = JSON.stringify([body.turn, body.choice, body.actions]);
    if (run2.lastKey === key2) return run2.lastResponse;
    check(!run2.done && run2.turn === body.turn);
    const { choice, actions } = body;
    const out = {};
    if (run2.game === "quiz") {
      check(Number.isInteger(choice) && choice >= 0 && choice <= 3);
      const answer = run2.answers[run2.turn];
      Object.assign(out, answer);
      if (choice === answer.correct) run2.points += answer.points;
      run2.done = run2.turn === 31;
    } else if (run2.game === "memory") {
      check(Number.isInteger(choice) && run2.deck[choice] != null && choice !== run2.open);
      out.symbol = run2.deck[choice];
      if (run2.open === null) run2.open = choice;
      else {
        out.match = run2.deck[run2.open] === out.symbol;
        if (out.match) {
          run2.deck[choice] = run2.deck[run2.open] = null;
          run2.pairs++;
        }
        run2.open = null;
      }
      out.pairs = run2.pairs;
      run2.done = run2.pairs === 8;
      run2.points = Math.max(0, run2.pairs * 100 - (Math.floor((run2.turn + 1) / 2) - run2.pairs) * 25);
    } else {
      const elapsed = Date.now() - run2.start;
      check(Array.isArray(actions));
      if (additions.includes(run2.game)) {
        const score = replay(run2.game, run2.config, actions, elapsed);
        check(score !== null);
        run2.points = score;
      } else if (run2.game === "shift") {
        check(actions.length === 5 && actions.every((t) => Number.isSafeInteger(t) && t >= 0 && t <= 3e3));
        check(actions.reduce((a, b) => a + b, 0) + 4 * 650 <= elapsed + 100);
        run2.points = actions.reduce((sum, t, i) => sum + shift(run2.gears[i], t).points, 0);
      } else {
        let prev = -100, lane = 1;
        check(actions.length <= 301);
        for (const a of actions) {
          check(Array.isArray(a) && a.length === 2);
          const [t, d] = a;
          check(Number.isSafeInteger(t) && t - prev >= 100 && t <= finish && Math.abs(d) === 1 && typeof d === "number");
          lane += d;
          check(lane >= 0 && lane <= 2);
          prev = t;
        }
        const result2 = drive(run2.track, actions, finish);
        check(result2.elapsed <= elapsed + 100 && prev <= result2.elapsed + 1);
        run2.points = result2.points;
      }
      run2.done = true;
    }
    run2.turn++;
    run2.lastKey = key2;
    return run2.lastResponse = { ...out, score: run2.points, done: !!run2.done };
  }
  var key = "luzik.arcade.v1";
  var valid = (n) => typeof n === "string" && /^[a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ_-]{2,16}$/u.test(n);
  var state = { name: "", scores: [] };
  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (data && valid(data.name) && Array.isArray(data.scores)) {
        state = { name: data.name, scores: data.scores.filter((x) => valid(x?.name) && games.includes(x.game) && Number.isSafeInteger(x.points)) };
      }
    } catch {
    }
  }
  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      throw Object.assign(new Error("Przegl\u0105darka blokuje zapis wynik\xF3w."), { status: 400 });
    }
  }
  function profile() {
    return { name: state.name, best: Object.fromEntries(state.scores.filter((x) => x.name === state.name).map((x) => [x.game, x.points])) };
  }
  function board(game2) {
    const scores = state.scores.filter((x) => x.game === game2).sort((a, b) => b.points - a.points);
    return scores.map((x, i) => ({ ...x, mine: x.name === state.name, position: i + 1, place: scores.findIndex((y) => y.points === x.points) + 1 })).filter((x) => x.position <= 20 || x.mine);
  }
  async function api(path, body = {}) {
    if (path === "start") return structuredClone(start(body.game, "local"));
    const r = runs.get(body.id);
    if (path === "play") {
      check(r, "Rozpocznij now\u0105 gr\u0119.", 410);
      return play(r, body);
    }
    load();
    if (path === "board") return board(body.game);
    if (path === "me") return profile();
    check(valid(body.name), "Wpisz 2\u201316 znak\xF3w. U\u017Cyj liter, cyfr, my\u015Blnika lub podkre\u015Blenia.");
    state.name = body.name;
    if (path === "name") {
      persist();
      return profile();
    }
    check(path === "save" && r?.done);
    const old = state.scores.find((x) => x.game === r.game && x.name === state.name);
    const record = !old || old.points < r.points;
    if (!old) state.scores.push({ game: r.game, name: state.name, points: r.points });
    else if (record) old.points = r.points;
    persist();
    return { ...profile(), record, place: board(r.game).find((x) => x.mine).place };
  }

  // luzik/public/entry.mjs
  var originals = {
    quiz: [
      "Quiz diagnosty",
      "Wiedza",
      "book",
      "32 pytania z motoryzacji i diagnostyki. Zdob\u0105d\u017A 92 pkt.",
      "Odpowiedz na 16 pyta\u0144 z teorii i rozwi\u0105\u017C 16 przypadk\xF3w z warsztatu. Po ka\u017Cdym pytaniu poznasz wyja\u015Bnienie.",
      "\u0141atwe pytanie daje 1 pkt, \u015Brednio wa\u017Cne 2 pkt, a wa\u017Cne 3 pkt. Do zdobycia 92 pkt. Bez limitu czasu."
    ],
    shift: [
      "Idealny bieg",
      "Refleks",
      "zap",
      "Traf w zielone pole i zmie\u0144 bieg w idealnym momencie.",
      "Traf wskaz\xF3wk\u0105 w zielone pole. Naci\u015Bnij spacj\u0119 lub przycisk zmiany biegu, gdy obroty b\u0119d\u0105 blisko celu.",
      "Masz 5 zmian, ka\u017Cda jest warta do 100 pkt. Cel i tempo zmieniaj\u0105 si\u0119 z ka\u017Cdym biegiem."
    ],
    memory: [
      "Pami\u0119\u0107 mechanika",
      "Pami\u0119\u0107",
      "cards",
      "Odkrywaj karty i po\u0142\u0105cz w pary cz\u0119\u015Bci samochodowe.",
      "Odkryj dwie karty. Je\u015Bli maj\u0105 ten sam symbol, zostaj\u0105 na stole. Znajd\u017A wszystkie 8 par w jak najmniejszej liczbie pr\xF3b.",
      "Ka\u017Cda para daje 100 pkt. Za ka\u017Cd\u0105 nietrafion\u0105 pr\xF3b\u0119 tracisz 25 pkt z ko\u0144cowego wyniku."
    ],
    race: [
      "Nocny sprint",
      "Zr\u0119czno\u015B\u0107",
      "wheel",
      "Omijaj auta i zbieraj b\u0142yskawice na nocnej trasie.",
      "Przetrwaj 30 sekund na trasie. Zmieniaj pas strza\u0142kami, klawiszami A i D lub przyciskami pod drog\u0105.",
      "Zbieraj b\u0142yskawice za 25 pkt. Ka\u017Cda sekunda daje 10 pkt. Po trzech st\u0142uczkach ko\u0144czysz przejazd."
    ]
  };
  var games2 = { ...originals, ...extraGames };
  var stopRound;
  var main = document.querySelector("#main");
  var dialog = document.querySelector("#dialog");
  var profile2 = document.querySelector("#profile");
  var sound = document.querySelector("#sound");
  var toast = document.querySelector("#toast");
  var insta = `<a class="insta" href="https://www.instagram.com/luzik_garage/" target="_blank" rel="noopener noreferrer">${icon("insta")} @luzik_garage</a>`;
  var button = (text, action, ico = "play", style = "primary") => `<button type="button" class="${style}" data-go="${action}">${icon(ico)} ${text}</button>`;
  var art = (g) => `<div class="art"><div class="badge">${icon(games2[g][2])} ${games2[g][1]}</div></div>`;
  var me = { name: "", best: {} };
  var game = "quiz";
  var screen;
  var run;
  var frame;
  var serial = 0;
  var keys;
  var timer;
  var refresh;
  var toastTimer;
  var audio;
  var loud = true;
  try {
    loud = localStorage.getItem("luzik-audio") !== "off";
  } catch {
  }
  function tone(f = 540, len = 0.09, delay = 0) {
    if (!audio || !loud) return;
    const o = audio.createOscillator(), gain = audio.createGain(), start3 = audio.currentTime + delay;
    o.type = "triangle";
    o.frequency.value = f;
    o.connect(gain).connect(audio.destination);
    gain.gain.setValueAtTime(0.14, start3);
    gain.gain.exponentialRampToValueAtTime(1e-3, start3 + len);
    o.start(start3);
    o.stop(start3 + len);
  }
  function chime(good) {
    tone(good ? 660 : 180, 0.18);
    tone(good ? 990 : 110, 0.2, 0.1);
  }
  function soundState() {
    sound.innerHTML = icon(loud ? "sound" : "mute");
    sound.title = loud ? "Wy\u0142\u0105cz d\u017Awi\u0119k" : "W\u0142\u0105cz d\u017Awi\u0119k";
    sound.setAttribute("aria-pressed", loud);
  }
  document.addEventListener("click", () => {
    try {
      audio ??= new AudioContext();
      audio.resume();
    } catch {
    }
  }, true);
  sound.onclick = () => {
    loud = !loud;
    soundState();
    tone();
    try {
      localStorage.setItem("luzik-audio", loud ? "on" : "off");
    } catch {
    }
  };
  soundState();
  function notify(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => toast.hidden = true, 3200);
  }
  var errorText = (e) => e.status ? e.message : "Nie uda\u0142o si\u0119 wykona\u0107 tej operacji. Spr\xF3buj ponownie.";
  var homeNav = document.querySelector("#home");
  var boardNav = document.querySelector("#board");
  homeNav.innerHTML = icon("game") + " Gry";
  boardNav.innerHTML = icon("cup") + " Rankingi";
  function renderProfile() {
    profile2.innerHTML = `<span class="avatar">${helmet}</span><b></b>${icon("edit")}`;
    profile2.querySelector("b").textContent = me.name || "Gracz";
  }
  renderProfile();
  var ready = api("me").then((data) => {
    me = data;
    renderProfile();
  }).catch(() => notify("Nie uda\u0142o si\u0119 odczyta\u0107 profilu."));
  function nameField() {
    return `<label class="field">Tw\xF3j nick<input name="nick" autocomplete="nickname" minlength="2" maxlength="16" required placeholder="Wpisz nick" value="${me.name}"></label>
    <p class="hint">Ka\u017Cdy nick ma w\u0142asny rekord w tej przegl\u0105darce.</p>`;
  }
  profile2.onclick = async () => {
    if (screen === "playing") return;
    await ready;
    dialog.innerHTML = `<form><h2>Profil gracza</h2>${nameField()}<div class="actions"><button type="button" class="secondary" data-go="close">Anuluj</button><button class="primary">Zapisz nick</button></div></form>`;
    dialog.showModal();
    dialog.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      f.querySelector(".primary").disabled = true;
      try {
        me = await api("name", { name: f.nick.value.trim() });
        renderProfile();
        dialog.close();
        if (screen === "board") ranking();
        if (screen === "result" && main.querySelector("input")) main.querySelector("input").value = me.name;
      } catch (e2) {
        f.querySelector(".hint").textContent = errorText(e2);
      } finally {
        f.querySelector(".primary").disabled = false;
      }
    };
  };
  function page(type) {
    screen = type;
    document.querySelector(".game-title").textContent = type === "board" ? "GARAGE ARCADE / RANKINGI LOKALNE" : "GARAGE ARCADE / " + games2[game][1].toUpperCase() + " / " + games2[game][0];
    ++serial;
    stopRound?.();
    stopRound = null;
    clearTimeout(timer);
    clearInterval(refresh);
    cancelAnimationFrame(frame);
    keys = null;
    main.className = "wrap " + type;
    main.dataset.game = type === "home" ? "quiz" : game;
    profile2.disabled = type === "playing";
    homeNav.classList.toggle("active", type !== "board");
    boardNav.classList.toggle("active", type === "board");
    window.scrollTo(0, 0);
  }
  function home() {
    location.href = "../index.html#gry";
  }
  function ranking() {
    page("board");
    const s = serial;
    main.innerHTML = `<section class="ranks"><div class="section-title"><h2>${icon("cup")} Rankingi</h2><span class="online">\u0141\u0105czenie\u2026</span></div>
    <select class="rank-select" aria-label="Wybierz ranking">${Object.keys(games2).map((g) => `<option value="${g}" ${game === g ? "selected" : ""}>${games2[g][0]}</option>`).join("")}</select>
    <div class="tabs">${Object.keys(games2).map((g) => `<button data-game="${g}" data-go="board" aria-pressed="${game === g}">${icon(games2[g][2])} ${games2[g][0]}</button>`).join("")}</div>
    <div class="panel"><div class="rank-head"><h3>${games2[game][0]}</h3><span>TOP 20</span></div>
    <div id="rows">Pobieranie wynik\xF3w\u2026</div>
    <div class="actions">${button("Wr\xF3\u0107 do gier", "home", "left", "secondary")}${button("Zagraj", "game")}</div></div></section>`;
    const rows = main.querySelector("#rows"), status = main.querySelector(".online");
    main.querySelector(".rank-select").onchange = (e) => {
      game = e.target.value;
      ranking();
    };
    let pending = false;
    async function load2() {
      if (pending) return;
      pending = true;
      try {
        const data = await api("board", { game });
        if (s !== serial) return;
        status.textContent = "Lokalnie";
        status.classList.add("live");
        rows.innerHTML = data.length ? `<table><thead><tr><th>Miejsce</th><th>Gracz</th><th>Punkty</th></tr></thead><tbody>${data.map((x) => `
        <tr class="${x.mine ? "mine" : ""} ${x.position > 20 ? "extra" : ""}"><td>${x.place <= 3 ? icon("cup") : ""} ${x.place}.</td><td>${x.name}${x.mine ? " (Ty)" : ""}</td><td>${x.points}</td></tr>`).join("")}</tbody></table>
        <p class="hint">Liczy si\u0119 najlepszy wynik gracza. Przy remisie gracze dziel\u0105 miejsce.</p>` : `<div class="empty">${icon("cup")}<h3>Tu mo\u017Ce by\u0107 Tw\xF3j nick</h3><p>Zagraj i zapisz pierwszy wynik w tej grze.</p></div>`;
      } catch (e) {
        status.classList.remove("live");
        status.textContent = "Offline";
        rows.textContent = errorText(e);
      } finally {
        pending = false;
      }
    }
    load2();
    refresh = setInterval(load2, 12e3);
  }
  function intro() {
    page("intro");
    const [name, , , , desc, rules] = games2[game];
    main.innerHTML = `<section class="panel introbox">${art(game)}<div class="copy"><h2>${name}</h2><p>${desc}</p><p>${rules}</p><div class="actions">${button("Gry", "home", "left", "secondary")}${button("Start", "start")}</div></div></section>`;
  }
  async function start2() {
    const btn = main.querySelector("[data-go=start]");
    if (btn.disabled) return;
    btn.disabled = true;
    const s = serial;
    await ready;
    try {
      const data = await api("start", { game });
      if (s !== serial) return;
      run = { ...data, turn: 0, correct: 0 };
      page("playing");
      main.innerHTML = `<section class="panel arena"><div class="gamebar"><h3>${icon(games2[game][2])} ${games2[game][0]}</h3><button class="square" data-go="home" aria-label="Wyjd\u017A z gry">${icon("x")}</button></div>
      <div id="stage"></div></section>`;
      const stage = main.querySelector("#stage");
      if (extraGames[game]) {
        stopRound = mount(game, stage, run.config, {
          tone,
          chime,
          keyboard: (fn) => {
            keys = fn;
          },
          submit: (actions, summary) => submit(stage, actions, summary)
        });
      } else {
        const original = { quiz, shift: gears, memory, race };
        original[game](stage);
      }
    } catch (e) {
      notify(errorText(e));
      btn.disabled = false;
    }
  }
  async function play2(data, callback) {
    const s = serial;
    try {
      const response = await api("play", { id: run.id, turn: run.turn, ...data });
      if (s !== serial) return;
      run.turn++;
      run.score = response.score;
      callback(response);
    } catch (e) {
      if (s !== serial) return;
      const stage = main.querySelector("#stage");
      const retry = document.createElement("div");
      retry.className = "error";
      retry.innerHTML = `<p>${errorText(e)}</p>${e.status === 410 ? button("Nowa gra", "game", "retry") : '<button class="primary">Spr\xF3buj ponownie</button>'}`;
      stage.prepend(retry);
      if (e.status !== 410) retry.querySelector("button").onclick = () => {
        retry.remove();
        play2(data, callback);
      };
    }
  }
  function result(summary) {
    if (dialog.open) dialog.close();
    page("result");
    for (let i = 0; i < 4; i++) tone([440, 554, 660, 880][i], 0.25, i * 0.11);
    main.innerHTML = `<section class="panel results"><div class="eyebrow">${icon("flag")} ${games2[game][0]}</div>
    <h2>${run.score} <small>pkt</small></h2><p>${summary}</p>
    <form id="save">${nameField()}<button class="primary">${icon("cup")} Zapisz w rankingu</button></form>
    <div class="actions">${button("Wszystkie gry", "home", "game", "secondary")}${button("Jeszcze raz", "game", "retry", "secondary")}</div>
    <div class="social">Obserwuj na Instagramie ${insta}</div></section>`;
    const form = main.querySelector("form");
    form.onsubmit = async (e) => {
      e.preventDefault();
      const btn = form.querySelector("button");
      btn.disabled = true;
      try {
        const saved = await api("save", { id: run.id, name: form.nick.value.trim() });
        me = saved;
        renderProfile();
        form.innerHTML = `<h3>${saved.record ? "Nowy rekord!" : "Tw\xF3j rekord to " + saved.best[game] + " pkt"}</h3><p>Zajmujesz ${saved.place}. miejsce.</p>${button("Zobacz ranking", "board", "cup")}`;
        form.onsubmit = (e2) => e2.preventDefault();
        chime(true);
      } catch (e2) {
        btn.disabled = false;
        form.querySelector(".hint").textContent = errorText(e2);
      }
    };
  }
  function go(where) {
    if (where === "game" && game !== document.body.dataset.start) {
      location.href = game + ".html";
      return;
    }
    if (where === "close") return dialog.close();
    if (screen === "playing" && !dialog.open) {
      dialog.innerHTML = `<h2>Przerwa\u0107 gr\u0119?</h2><p>Stracisz wynik tej rundy. W grach na czas zegar dalej biegnie.</p><div class="actions">${button("Graj dalej", "close", "play")}${button("Wyjd\u017A", where, "x", "secondary")}</div>`;
      dialog.showModal();
      return;
    }
    if (dialog.open) dialog.close();
    tone(480, 0.065);
    ({ home, game: intro, board: ranking, start: start2 })[where]();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-go]");
    if (!b) return;
    if (screen !== "playing") game = b.closest("[data-game]")?.dataset.game || game;
    go(b.dataset.go);
  });
  window.addEventListener("keydown", (e) => {
    if (!dialog.open && !e.repeat && keys && keys(e.code)) e.preventDefault();
  });
  game = document.body.dataset.start;
  intro();
  function quiz(stage) {
    const n = run.turn, q = run.questions[n];
    stage.innerHTML = `<div class="stats"><b>${n < 16 ? "Teoria" : "Praktyka"} \xB7 ${n + 1}/32</b><strong>${run.score || 0} / 92 pkt</strong></div>
    <div class="progress"><div style="width:${(n + 1) * 100 / 32}%"></div></div>
    <div class="value">Za ${q.points} pkt</div><h2>${q.text}</h2>
    <div class="answers">${q.options.map((a, i) => `<button><b>${"ABCD"[i]}</b>${a}</button>`).join("")}</div>
    <div aria-live="polite" id="feedback"></div>`;
    const options = stage.querySelectorAll(".answers button");
    options.forEach((b, i) => b.onclick = () => {
      options.forEach((o) => o.disabled = true);
      b.classList.add("picked");
      play2({ choice: i }, (a) => {
        const good = a.correct === i;
        if (good) run.correct++;
        chime(good);
        options[a.correct].classList.add("good");
        if (!good) b.classList.add("wrong");
        stage.querySelector("strong").textContent = a.score + " / 92 pkt";
        const feedback = stage.querySelector("#feedback");
        feedback.innerHTML = `<p><b>${good ? "Dobrze! +" + q.points + " pkt" : "B\u0142\u0119dna odpowied\u017A."}</b> ${a.why}</p>
        <button class="primary">${a.done ? "Zobacz wynik" : n === 15 ? "Przejd\u017A do praktyki" : "Nast\u0119pne pytanie"} ${icon("right")}</button>`;
        const next = feedback.querySelector("button");
        next.onclick = () => {
          if (a.done) result("Poprawne odpowiedzi: " + run.correct + " / 32 \xB7 Maksimum: 92 pkt");
          else {
            quiz(stage);
            window.scrollTo(0, 0);
          }
        };
        next.scrollIntoView({ block: "nearest" });
      });
    });
  }
  function memory(stage) {
    const parts = ["battery", "key", "wrench", "tire", "oil", "fuel", "plug", "car"];
    const names = ["Akumulator", "Klucz", "Klucz p\u0142aski", "Ko\u0142o", "Olej", "Paliwo", "Wtyczka", "Auto"];
    stage.innerHTML = `<div class="stats"><b>Pary: 0/8</b><strong>Pr\xF3by: 0</strong></div>
    <div class="memory">${Array.from({ length: 16 }, (_, i) => `<button aria-label="Karta ${i + 1}">?</button>`).join("")}</div>
    <p class="hint">Znajd\u017A wszystkie pary cz\u0119\u015Bci.</p>`;
    let first, busy = false;
    stage.querySelectorAll(".memory button").forEach((b, i) => b.onclick = () => {
      if (busy || b.disabled) return;
      busy = true;
      b.disabled = true;
      play2({ choice: i }, (a) => {
        b.className = "shown part" + a.symbol;
        b.innerHTML = icon(parts[a.symbol]);
        b.setAttribute("aria-label", names[a.symbol]);
        if (!first) {
          first = b;
          busy = false;
          tone();
          return;
        }
        const tries = run.turn / 2;
        stage.querySelector(".stats b").textContent = "Pary: " + a.pairs + "/8";
        stage.querySelector("strong").textContent = "Pr\xF3by: " + tries;
        chime(a.match);
        if (a.match) {
          first.classList.add("matched");
          b.classList.add("matched");
          first = null;
          busy = false;
          if (a.done) timer = setTimeout(() => result("Wszystkie pary znalezione! Liczba pr\xF3b: " + tries), 650);
        } else {
          timer = setTimeout(() => {
            for (const c of [first, b]) {
              c.className = "";
              c.textContent = "?";
              c.setAttribute("aria-label", "Karta " + (Array.from(c.parentElement.children).indexOf(c) + 1));
              c.disabled = false;
            }
            first = null;
            busy = false;
          }, 750);
        }
      });
    });
  }
  function countdown(stage, draw, begin) {
    const el = stage.querySelector(".count");
    draw();
    let n = 3;
    const tick = () => {
      if (!n) {
        el.remove();
        tone(880, 0.2);
        begin();
        return;
      }
      el.textContent = n--;
      tone(440);
      timer = setTimeout(tick, 700);
    };
    tick();
  }
  function submit(stage, actions, summary) {
    cancelAnimationFrame(frame);
    keys = null;
    stage.innerHTML = "<p>Sprawdzam wynik\u2026</p>";
    play2({ actions }, () => result(summary));
  }
  function gears(stage) {
    const actions = [];
    let started = 0, sum = 0, perfect = 0;
    stage.innerHTML = `<div class="stats"><b></b><strong>0 pkt</strong></div>
    <div class="screen"><canvas width="720" height="450" aria-label="Obrotomierz"></canvas><div class="count"></div></div>
    <div class="target"></div><button id="shift" class="primary" disabled>Zmie\u0144 bieg ${icon("zap")}</button>
    <p class="hint">Traf w zielone pole przyciskiem lub spacj\u0105.</p>`;
    const ctx = stage.querySelector("canvas").getContext("2d");
    const btn = stage.querySelector("#shift"), target = stage.querySelector(".target");
    function draw(t) {
      drawDial(ctx, shift(run.gears[actions.length], t).rpm, run.gears[actions.length].target);
    }
    function next() {
      stage.querySelector(".stats b").textContent = "Bieg " + (actions.length + 1) + " \u2192 " + (actions.length + 2);
      target.textContent = "Cel: " + run.gears[actions.length].target + " obr./min";
      draw(0);
    }
    function change(t) {
      if (btn.disabled) return;
      cancelAnimationFrame(frame);
      const gear = run.gears[actions.length];
      t = Math.min(t, Math.ceil(7e3 / gear.rate));
      draw(t);
      const s = shift(gear, t);
      if (s.points === 100) perfect++;
      actions.push(t);
      sum += s.points;
      chime(s.points >= 80);
      target.textContent = s.message + "  +" + s.points + " pkt";
      stage.querySelector("strong").textContent = sum + " pkt";
      btn.disabled = true;
      timer = setTimeout(() => {
        if (actions.length === 5) submit(stage, actions, "Idealne zmiany: " + perfect + " / 5 \xB7 Maksimum: 500 pkt");
        else {
          next();
          begin();
        }
      }, 900);
    }
    const elapsed = () => Math.floor(performance.now() - started);
    function animate() {
      const t = elapsed();
      if (t * run.gears[actions.length].rate >= 7e3) return change(t);
      draw(t);
      frame = requestAnimationFrame(animate);
    }
    function begin() {
      btn.disabled = false;
      started = performance.now();
      animate();
    }
    btn.onclick = () => change(elapsed());
    keys = (code) => {
      if (code === "Space") {
        change(elapsed());
        return true;
      }
    };
    next();
    countdown(stage, () => draw(0), begin);
  }
  function race(stage) {
    const actions = [];
    stage.innerHTML = `<div class="stats"><b></b><span></span><strong></strong></div>
    <div class="screen road"><canvas width="320" height="390" aria-label="Droga z trzema pasami"></canvas><div class="count"></div></div>
    <div class="controls"><button aria-label="W lewo">${icon("left")}</button><button aria-label="W prawo">${icon("right")}</button></div>
    <div class="hint">Zmieniaj pas \xB7 \u2190 \u2192 lub A D</div>`;
    const ctx = stage.querySelector("canvas").getContext("2d");
    const stats = stage.querySelector(".stats").children;
    let started, prev, moving = false;
    const elapsed = () => Math.floor(performance.now() - started);
    const state2 = (t) => drive(run.track, actions, t);
    function move(d) {
      if (!moving) return;
      const t = elapsed(), now = state2(t);
      if (now.done || now.lane + d < 0 || now.lane + d > 2 || t - (actions.at(-1)?.[0] ?? -100) < 100) return;
      actions.push([t, d]);
      tone(310, 0.04);
    }
    const buttons = stage.querySelectorAll(".controls button");
    buttons.forEach((b, i) => {
      b.onpointerdown = (e) => {
        e.preventDefault();
        move(i ? 1 : -1);
      };
      b.onclick = (e) => {
        if (e.detail === 0) move(i ? 1 : -1);
      };
    });
    keys = (code) => {
      if (["ArrowLeft", "KeyA"].includes(code)) {
        move(-1);
        return true;
      }
      if (["ArrowRight", "KeyD"].includes(code)) {
        move(1);
        return true;
      }
    };
    function draw(t) {
      const s = state2(t);
      stats[0].textContent = "\u2665".repeat(s.lives) + "\u2661".repeat(3 - s.lives);
      stats[1].textContent = Math.ceil((finish - s.elapsed) / 1e3) + " s";
      stats[2].textContent = s.points + " pkt";
      drawTrack(ctx, run.track, s);
      if (s.last && s.last.at !== prev) chime(!s.last.hit);
      prev = s.last?.at;
      return s;
    }
    function animate() {
      const s = draw(elapsed());
      if (s.done) {
        moving = false;
        timer = setTimeout(() => submit(stage, actions, (s.lives ? "Meta!" : "Koniec przejazdu!") + " Czas: " + (s.elapsed / 1e3).toFixed(1).replace(".", ",") + " s \xB7 B\u0142yskawice: " + s.bolts), 500);
      } else frame = requestAnimationFrame(animate);
    }
    countdown(stage, () => draw(0), () => {
      moving = true;
      started = performance.now();
      animate();
    });
  }
})();
