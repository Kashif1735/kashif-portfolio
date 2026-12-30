// Draws each project's laptop screen on a canvas (illustrative UI with sample data).
// To use a real screenshot instead, add  shot: 'my-screenshot.png'  to a project in script.js.
(() => {
  const W = 1280, H = 800;
  let g, c; // drawing context, accent colour

  const box = (x, y, w, h, fill, r = 14) => { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const text = (s, x, y, size = 20, fill = '#e8edff', weight = 500, align = 'left', font = 'Inter, system-ui, sans-serif') => {
    g.fillStyle = fill; g.font = `${weight} ${size}px ${font}`; g.textAlign = align; g.fillText(s, x, y); g.textAlign = 'left';
  };
  const mono = (s, x, y, fill, size = 20) => text(s, x, y, size, fill, 500, 'left', 'Consolas, monospace');
  const dot = (x, y, r, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const path = (pts, stroke, width = 3, dash = []) => {
    g.strokeStyle = stroke; g.lineWidth = width; g.lineJoin = 'round'; g.setLineDash(dash); g.beginPath();
    pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.setLineDash([]);
  };
  // repeatable pseudo-random, so screens look the same on every load
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const card = (x, y, w, h, title) => { box(x, y, w, h, '#141b33'); if (title) text(title, x + 22, y + 36, 19, '#aab5da', 600); };
  const kpi = (x, y, w, label, value) => { card(x, y, w, 108); text(label, x + 22, y + 36, 17, '#8e9ac2'); text(value, x + 22, y + 84, 38, '#fff', 700); box(x + w - 30, y + 24, 8, 60, c, 4); };
  const bars = (x, y, w, h, values, labels) => {
    const step = w / values.length;
    values.forEach((v, i) => {
      box(x + i * step + step * .18, y + h - v * h, step * .64, v * h, i % 2 ? c : c + 'aa', 6);
      if (labels) text(labels[i], x + i * step + step / 2, y + h + 26, 15, '#8e9ac2', 500, 'center');
    });
  };
  const hbars = (x, y, w, items, gap = 44) => items.forEach(([label, v], i) => {
    text(label, x, y + i * gap + 14, 16, '#aab5da');
    box(x + 150, y + i * gap, w - 150, 16, '#222b4a', 8);
    box(x + 150, y + i * gap, (w - 150) * v, 16, c, 8);
  });
  const donut = (x, y, r, parts) => {
    let a = -Math.PI / 2;
    parts.forEach(([v, col]) => { g.strokeStyle = col; g.lineWidth = r * .34; g.beginPath(); g.arc(x, y, r, a, a + v * 6.283 - .03); g.stroke(); a += v * 6.283; });
  };
  const shell = (title, tabs) => {
    box(0, 0, W, H, '#0a0f20', 0);
    box(0, 0, W, 72, '#111830', 0);
    box(24, 20, 32, 32, c, 8);
    text(title, 72, 45, 24, '#fff', 700);
    tabs.forEach((t, i) => text(t, W - 40 - (tabs.length - 1 - i) * 130, 44, 17, i ? '#7f8ab0' : c, 600, 'right'));
  };

  const draw = {
    home() {
      shell('Home Price Predictor', ['Overview', 'Features', 'Model']);
      kpi(24, 96, 300, 'Properties (sample)', '1,240'); kpi(344, 96, 300, 'Median price', '₹ 68 L'); kpi(664, 96, 300, 'Features used', '12');
      card(984, 96, 272, 680, 'Estimate a price');
      [['Location', 'Kalaburagi'], ['Area', '1,450 sq ft'], ['Bedrooms', '3'], ['Bathrooms', '2'], ['Parking', 'Yes']].forEach(([k, v], i) => {
        text(k, 1006, 172 + i * 82, 15, '#8e9ac2'); box(1006, 184 + i * 82, 228, 38, '#202947', 8); text(v, 1020, 209 + i * 82, 17);
      });
      box(1006, 600, 228, 52, c, 26); text('Predict', 1120, 633, 19, '#fff', 700, 'center'); text('₹ 72.4 L', 1120, 722, 40, '#35e0c2', 700, 'center');
      card(24, 224, 560, 552, 'Actual vs predicted');
      const r = rnd(7);
      for (let i = 0; i < 130; i++) { const t = r(); dot(70 + t * 480, 730 - t * 420 + (r() - .5) * 90, 5.5, c + 'bb'); }
      path([[70, 730], [550, 310]], '#35e0c2', 3, [10, 8]);
      card(604, 224, 360, 552, 'Feature importance');
      hbars(626, 290, 316, [['Area', .92], ['Location', .81], ['Bedrooms', .55], ['Bathrooms', .43], ['Age', .34], ['Parking', .28], ['Gym', .17], ['Lift', .12]], 58);
    },
    credit() {
      shell('Credit Card Financial Report', ['Revenue', 'Customers', 'Weekly']);
      kpi(24, 96, 300, 'Revenue (sample)', '$ 55 M'); kpi(344, 96, 300, 'Transaction amount', '$ 45 M'); kpi(664, 96, 300, 'Interest earned', '$ 8 M'); kpi(984, 96, 272, 'Transactions', '655 K');
      card(24, 224, 720, 300, 'Revenue by quarter'); bars(60, 290, 650, 190, [.62, .74, .68, .91], ['Q1', 'Q2', 'Q3', 'Q4']);
      card(764, 224, 492, 300, 'By card category'); donut(900, 390, 86, [[.55, c], [.25, '#35e0c2'], [.13, '#ffb84d'], [.07, '#ff6b8b']]);
      ['Blue', 'Silver', 'Gold', 'Platinum'].forEach((s, i) => { dot(1060, 318 + i * 46, 8, [c, '#35e0c2', '#ffb84d', '#ff6b8b'][i]); text(s, 1080, 324 + i * 46, 18); });
      card(24, 544, 410, 232, 'By expenditure type'); hbars(46, 600, 366, [['Bills', .9], ['Travel', .7], ['Food', .55], ['Fuel', .42]]);
      card(454, 544, 410, 232, 'By job'); hbars(476, 600, 366, [['Business', .85], ['White-collar', .66], ['Self-employed', .48], ['Govt', .38]]);
      card(884, 544, 372, 232, 'Chip usage'); bars(910, 600, 320, 130, [.85, .6, .3], ['Swipe', 'Chip', 'Online']);
    },
    mental() {
      shell('Mental Health Survey Insights', ['Summary', 'Workplace', 'Demographics']);
      kpi(24, 96, 400, 'Responses (sample)', '1,250'); kpi(440, 96, 400, 'Sought treatment', '50%'); kpi(856, 96, 400, 'Report work stress', '43%');
      card(24, 224, 400, 552, 'Sentiment'); donut(224, 450, 120, [[.46, '#35e0c2'], [.31, c], [.23, '#ff6b8b']]); text('46%', 224, 465, 42, '#fff', 700, 'center');
      [['Positive', '#35e0c2'], ['Neutral', c], ['Negative', '#ff6b8b']].forEach(([s, col], i) => { dot(120, 640 + i * 38, 8, col); text(s, 142, 646 + i * 38, 18); });
      card(440, 224, 816, 270, 'Stress level by age group'); bars(480, 290, 740, 150, [.55, .78, .86, .64, .41], ['18–24', '25–31', '32–38', '39–45', '46+']);
      card(440, 510, 816, 266, 'Factors linked to seeking treatment'); hbars(466, 570, 760, [['Family history', .86], ['Work interference', .72], ['Benefits', .52], ['Remote work', .31]], 48);
    },
    gold() {
      shell('Gold Price Forecast', ['1Y', '5Y', 'Max']);
      kpi(24, 96, 400, 'Latest (sample series)', '2,412'); kpi(440, 96, 400, 'Forecast, next period', '2,486'); kpi(856, 96, 400, 'Trend', '▲ Up');
      card(24, 224, 1232, 552, 'Price history and forecast');
      for (let i = 0; i < 5; i++) path([[60, 310 + i * 100], [1220, 310 + i * 100]], '#ffffff10', 1);
      const r = rnd(21), hist = []; let y = 690;
      for (let x = 60; x <= 900; x += 14) { y += (r() - .59) * 34; y = Math.max(360, Math.min(720, y)); hist.push([x, y]); }
      g.fillStyle = c + '26'; g.beginPath(); g.moveTo(60, 735); hist.forEach(p => g.lineTo(...p)); g.lineTo(hist.at(-1)[0], 735); g.fill();
      path(hist, c, 4);
      const [lx, ly] = hist.at(-1);
      g.fillStyle = '#35e0c222'; g.beginPath(); g.moveTo(lx, ly); g.lineTo(1220, ly - 150); g.lineTo(1220, ly + 10); g.fill();
      path([[lx, ly], [980, ly - 20], [1060, ly - 30], [1140, ly - 62], [1220, ly - 78]], '#35e0c2', 4, [12, 9]);
      text('forecast', 1100, 300, 18, '#35e0c2', 600);
    },
    loan() {
      shell('Loan Approval Model', ['Predict', 'Data', 'Metrics']);
      card(24, 96, 420, 680, 'Applicant');
      [['Income', '₹ 52,000 / month'], ['Loan amount', '₹ 8,00,000'], ['Term', '60 months'], ['Credit history', 'Good'], ['Dependents', '1'], ['Property area', 'Urban']].forEach(([k, v], i) => {
        text(k, 48, 172 + i * 86, 16, '#8e9ac2'); box(48, 184 + i * 86, 372, 42, '#202947', 8); text(v, 64, 212 + i * 86, 19);
      });
      box(48, 700, 372, 54, c, 27); text('Check eligibility', 234, 734, 20, '#fff', 700, 'center');
      card(464, 96, 792, 340, 'Decision'); donut(640, 278, 100, [[.82, '#35e0c2'], [.18, '#222b4a']]); text('82%', 640, 293, 44, '#fff', 700, 'center');
      text('Likely to be approved', 800, 260, 38, '#35e0c2', 700); text('Sample applicant · repayment risk: low', 800, 304, 20, '#8e9ac2');
      card(464, 456, 792, 320, 'What drives the decision'); hbars(490, 520, 736, [['Credit history', .94], ['Income', .7], ['Loan amount', .58], ['Term', .3], ['Dependents', .18]], 48);
    },
    cyber() {
      shell('CyberSentinel', ['Dashboard', 'Scanner', 'Vault']);
      card(24, 96, 820, 340, 'Network monitor (simulated traffic)');
      const r = rnd(3), line = (base, amp) => Array.from({ length: 60 }, (_, i) => [50 + i * 13, base - r() * amp - (i > 38 && i < 45 && amp > 50 ? 90 : 0)]);
      path(line(380, 80), c, 3); path(line(410, 30), '#35e0c2', 3);
      card(864, 96, 392, 340, 'Phishing detector'); box(886, 158, 348, 44, '#202947', 8); mono('http://secure-login.example', 900, 186, '#c8d1ee', 17);
      donut(1060, 310, 70, [[.91, '#ff6b8b'], [.09, '#222b4a']]); text('91%', 1060, 320, 30, '#fff', 700, 'center'); text('Suspicious', 1060, 420, 20, '#ff6b8b', 700, 'center');
      card(24, 456, 610, 320, 'File integrity (SHA-256)');
      ['config.yaml', 'server.js', 'users.db', 'index.html', 'auth.py'].forEach((f, i) => {
        mono(f, 48, 530 + i * 50, '#e8edff'); mono(['9f2a…c41e', '77bd…0a93', 'e3b0…b855', '4c1d…92fa', 'a8e4…17cd'][i], 260, 530 + i * 50, '#7f8ab0');
        text(i === 2 ? '● Modified' : '● Verified', 610, 530 + i * 50, 18, i === 2 ? '#ffb84d' : '#35e0c2', 600, 'right');
      });
      card(654, 456, 602, 320, 'Password vault (AES-256)');
      ['GitHub', 'Email', 'Cloud console', 'Bank portal'].forEach((s, i) => { box(676, 516 + i * 62, 558, 48, '#202947', 8); text(s, 696, 547 + i * 62, 19); mono('••••••••••••', 1080, 548 + i * 62, '#8e9ac2'); });
    },
    jarvis() {
      box(0, 0, W, H, '#050914', 0);
      for (let i = 5; i > 0; i--) { g.strokeStyle = c + (60 - i * 8).toString(16).padStart(2, '0'); g.lineWidth = 3; g.beginPath(); g.arc(380, 380, 60 + i * 42, 0, 7); g.stroke(); }
      donut(380, 380, 100, [[.3, c], [.2, '#35e0c2'], [.5, c + '55']]);
      text('JARVIS', 380, 392, 36, '#fff', 700, 'center'); text('Listening…', 380, 660, 24, '#35e0c2', 600, 'center');
      for (let i = 0; i < 40; i++) { const h = 8 + Math.abs(Math.sin(i * .7) * Math.sin(i * .23)) * 70; box(180 + i * 10, 720 - h / 2, 5, h, c, 3); }
      card(720, 60, 520, 680, 'Conversation');
      [['You', "What's the weather today?"], ['Jarvis', 'Fetching the forecast…'], ['Jarvis', '28°C and clear in Kalaburagi.'], ['You', 'Open my project folder'], ['Jarvis', 'Opening it now.']].forEach(([who, s], i) => {
        const me = who === 'You';
        box(me ? 830 : 746, 130 + i * 112, 384, 84, me ? c + '44' : '#202947', 18);
        text(who, me ? 852 : 768, 162 + i * 112, 15, '#35e0c2', 700); text(s, me ? 852 : 768, 194 + i * 112, 20);
      });
    },
    opdpass() {
      shell('Opdpass  ·  Clinic queue', ['Queue', 'Doctors', 'Reports']);
      card(24, 96, 360, 680, 'Now serving');
      text('A-14', 204, 270, 110, '#35e0c2', 700, 'center'); text('Dr. Sample · Room 2', 204, 320, 20, '#8e9ac2', 500, 'center');
      box(48, 370, 312, 58, c, 29); text('Call next token', 204, 407, 21, '#04211d', 700, 'center');
      box(48, 446, 312, 52, '#202947', 26); text('Skip / hold', 204, 479, 18, '#c8d1ee', 600, 'center');
      [['Waiting', '8'], ['Seen today', '13'], ['Avg. wait', '12 min']].forEach(([k, v], i) => { text(k, 52, 570 + i * 62, 18, '#8e9ac2'); text(v, 356, 570 + i * 62, 26, '#fff', 700, 'right'); });
      card(404, 96, 500, 680, 'Token queue');
      ['A-15', 'A-16', 'A-17', 'A-18', 'A-19', 'A-20', 'A-21', 'A-22'].forEach((t, i) => {
        box(426, 152 + i * 76, 456, 62, i ? '#1b2340' : c + '33', 14);
        text(t, 448, 192 + i * 76, 26, '#fff', 700); text(`Patient ${i + 1}`, 570, 190 + i * 76, 19, '#c8d1ee');
        text(i ? 'Waiting' : 'Next', 860, 190 + i * 76, 17, i ? '#8e9ac2' : '#35e0c2', 700, 'right');
      });
      box(940, 96, 316, 680, '#05070f', 46); box(954, 110, 288, 652, '#f4f7fb', 34); box(1046, 120, 104, 22, '#05070f', 11);
      text('Your token', 1098, 210, 22, '#667', 600, 'center'); box(988, 236, 220, 220, c, 30); text('A-18', 1098, 370, 72, '#fff', 700, 'center');
      text('3 patients ahead of you', 1098, 510, 20, '#1d2440', 700, 'center'); text('About 25 minutes', 1098, 544, 18, '#667', 500, 'center');
      box(988, 580, 220, 12, '#dbe2f0', 6); box(988, 580, 140, 12, c, 6);
      box(988, 660, 220, 56, '#1d2440', 28); text('View live queue', 1098, 696, 18, '#fff', 700, 'center');
    },
    pomo() {
      box(0, 0, W, H, '#f6f4f1', 0);
      box(0, 0, W, 80, '#fff', 0); text('POMO', 32, 52, 34, c, 800); box(200, 20, 560, 42, '#efece8', 21); text('Search products and stores', 224, 47, 17, '#8a857e');
      ['Categories', 'Sellers', 'Cart (2)'].forEach((s, i) => text(s, 830 + i * 130, 48, 18, '#33302b', 600));
      const hero = g.createLinearGradient(24, 0, 900, 0); hero.addColorStop(0, c); hero.addColorStop(1, '#ffb347'); box(24, 100, 884, 200, hero, 24);
      text('Shop from local sellers', 60, 184, 42, '#fff', 800); text('Many stores, one cart', 60, 224, 21, '#fff'); box(60, 242, 160, 40, '#fff', 20); text('Shop now', 140, 268, 17, c, 700, 'center');
      ['Grocery', 'Fashion', 'Electronics', 'Home', 'Beauty', 'Services'].forEach((s, i) => { dot(94 + i * 150, 356, 34, ['#ffe0d0', '#e4dcff', '#d5ecff', '#dcf3df', '#ffdbe7', '#fff0c2'][i]); text(s, 94 + i * 150, 416, 16, '#33302b', 600, 'center'); });
      ['Product A', 'Product B', 'Product C', 'Product D'].forEach((s, i) => {
        const x = 24 + i * 224; box(x, 440, 212, 336, '#fff', 18); box(x + 12, 452, 188, 170, ['#ffe0d0', '#d5ecff', '#dcf3df', '#e4dcff'][i], 12);
        dot(x + 106, 537, 46, '#ffffffcc'); text(s, x + 16, 656, 18, '#33302b', 700); text(`₹ ${[249, 599, 149, 899][i]}`, x + 16, 690, 22, '#111', 800); box(x + 16, 712, 180, 44, c, 22); text('Add to cart', x + 106, 740, 16, '#fff', 700, 'center');
      });
      box(940, 100, 316, 676, '#111', 46); box(954, 114, 288, 648, '#fff', 34);
      text('Your order', 978, 180, 24, '#111', 800); ['Product A', 'Product C'].forEach((s, i) => { box(978, 210 + i * 92, 70, 70, ['#ffe0d0', '#dcf3df'][i], 12); text(s, 1064, 240 + i * 92, 18, '#111', 700); text(`₹ ${[249, 149][i]}`, 1064, 268 + i * 92, 17, '#667'); });
      text('Delivery status', 978, 440, 18, '#667', 600);
      ['Order placed', 'Packed', 'Out for delivery', 'Delivered'].forEach((s, i) => { dot(992, 482 + i * 46, 10, i < 3 ? c : '#ddd'); text(s, 1016, 488 + i * 46, 17, i < 3 ? '#111' : '#999', 600); });
      box(978, 678, 240, 54, c, 27); text('Track order', 1098, 712, 18, '#fff', 700, 'center');
    }
  };

  window.drawScreen = (project) => {
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    g = canvas.getContext('2d'); c = project.color;
    draw[project.id]();
    return canvas;
  };
})();
