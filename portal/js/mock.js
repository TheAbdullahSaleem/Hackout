// Demo mode: a fake API with sample data, saved in this browser's localStorage.
// It answers the same calls, with the same shapes, as the real server in portal/server,
// so the pages don't care which one they talk to.
(function () {
  var HO = (window.HO = window.HO || {});
  var KEY = 'hackout-demo-v2';
  var ART = '../assets/orpheus/';

  function daysAgo(n) {
    return new Date(Date.now() - n * 86400000).toISOString();
  }

  var SHOP = [
    { id: 'item_jumprope', name: 'Speed jump rope', description: 'Adjustable rope with ball-bearing handles.', price: 40, category: 'Cardio', image: ART + 'rad_skater_dino.png', stock: 30 },
    { id: 'item_bands', name: 'Resistance band set', description: 'Five bands from light to extra heavy.', price: 60, category: 'Strength', image: ART + 'citricacid2_buffdino.png', stock: 25 },
    { id: 'item_bottle', name: 'HACKOUT water bottle', description: 'Steel bottle that keeps water cold all day.', price: 35, category: 'Everyday', image: ART + 'ahujaesh_drinking_dino.png', stock: 50 },
    { id: 'item_dumbbells', name: 'Adjustable dumbbells', description: 'A pair you can set from 2 to 10 kg.', price: 180, category: 'Strength', image: ART + 'MohammedMMC_Strong_Dino.png', stock: 6 },
    { id: 'item_mat', name: 'Yoga mat', description: 'Thick, grippy mat for stretching and floor work.', price: 90, category: 'Recovery', image: ART + 'leaping_dino.png', stock: 20 },
    { id: 'item_grip', name: 'Grip trainer', description: 'Adjustable hand grip for stronger forearms.', price: 25, category: 'Strength', image: ART + 'Furtsy_muscular_but_small_legged.png', stock: 40 },
    { id: 'item_goggles', name: 'Swim goggles', description: 'Anti-fog goggles for the pool.', price: 45, category: 'Sports', image: ART + 'Gautam_flash_Swimming_dino.png', stock: 15 },
    { id: 'item_roller', name: 'Foam roller', description: 'For sore legs after a long run.', price: 70, category: 'Recovery', image: ART + 'peepwamic_dino_sleeps.png', stock: 3 },
    { id: 'item_ball', name: 'Ball for your sport', description: 'Football, basketball, cricket or tennis. You pick.', price: 55, category: 'Sports', image: ART + 'dino_playing_cricket.png', stock: 20 },
    { id: 'item_hockey', name: 'Reaction light kit', description: 'Light-up pads for reaction drills.', price: 150, category: 'Sports', image: ART + 'orpheus-playing-hockey.png', stock: 4 }
  ];

  var EXPLORE = [
    { id: 'pub_1', name: 'Squat Jumper', description: 'A platformer where every jump is a real squat, tracked with your webcam.', author: 'sample_user_1', hours: 22.5, status: 'approved', image: ART + 'rad_skater_dino.png', repoUrl: '', demoUrl: '' },
    { id: 'pub_2', name: 'sit-up-straight', description: 'A tiny CLI that pings you every 30 minutes to fix your posture.', author: 'sample_user_2', hours: 6, status: 'approved', image: ART + 'Merlin04_improper_posture_dino.png', repoUrl: '', demoUrl: '' },
    { id: 'pub_3', name: 'Lap Counter', description: 'A waterproof button box that counts swim laps and shows your pace.', author: 'sample_user_3', hours: 31, status: 'in_review', image: ART + 'Gautam_flash_Swimming_dino.png', repoUrl: '', demoUrl: '' },
    { id: 'pub_4', name: 'Bowl Speed', description: 'Measures how fast you bowl in cricket using your phone camera.', author: 'sample_user_4', hours: 14, status: 'approved', image: ART + 'dino_playing_cricket.png', repoUrl: '', demoUrl: '' },
    { id: 'pub_5', name: 'Sip', description: 'A water reminder that grows a little plant when you drink enough.', author: 'sample_user_5', hours: 9.5, status: 'approved', image: ART + 'ahujaesh_drinking_dino.png', repoUrl: '', demoUrl: '' },
    { id: 'pub_6', name: 'Bedtime', description: 'Helps you wind down and get to bed on time.', author: 'sample_user_6', hours: 12, status: 'in_review', image: ART + 'peepwamic_dino_sleeps.png', repoUrl: '', demoUrl: '' }
  ];

  function seed() {
    return {
      user: { id: 'demo', name: 'Demo athlete', handle: 'demo', avatar: null, hackatimeConnected: true },
      projects: [
        {
          id: 'proj_demo_1', type: 'software', name: 'Rep Counter', description: 'A website that counts your push-ups using your laptop camera and cheers you on.',
          repoUrl: 'https://github.com/example/rep-counter', demoUrl: 'https://example.com/rep-counter', image: ART + 'rad_skater_dino.png',
          hackatimeProject: 'rep-counter', hours: 11.5, status: 'approved', platesAwarded: 115, reviewNote: '',
          createdAt: daysAgo(20), updatedAt: daysAgo(6)
        },
        {
          id: 'proj_demo_2', type: 'software', name: 'Water Buddy', description: 'A desktop reminder to drink water, with a streak counter that grows a plant.',
          repoUrl: 'https://github.com/example/water-buddy', demoUrl: '', image: '',
          hackatimeProject: 'water-buddy', hours: 4.25, status: 'changes_requested', platesAwarded: 0,
          reviewNote: 'Nice idea! Please add a screenshot and a link so we can try it.',
          createdAt: daysAgo(9), updatedAt: daysAgo(2)
        },
        {
          id: 'proj_demo_3', type: 'software', name: 'Stretch Timer', description: 'A CLI that walks you through a 5 minute stretch.',
          repoUrl: '', demoUrl: '', image: '', hackatimeProject: 'stretch-timer', hours: 1.5, status: 'draft', platesAwarded: 0,
          reviewNote: '', createdAt: daysAgo(1), updatedAt: daysAgo(1)
        }
      ],
      orders: [
        { id: 'ord_demo_1', itemId: 'item_bottle', itemName: 'HACKOUT water bottle', price: 35, status: 'shipped', createdAt: daysAgo(5) }
      ],
      checklist: { rsvp: true, slack: false }
    };
  }

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY));
      if (data && data.user) return data;
    } catch (e) {}
    var fresh = seed();
    save(fresh);
    return fresh;
  }

  function save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function clone(x) {
    return JSON.parse(JSON.stringify(x));
  }

  function respond(value) {
    return new Promise(function (resolve) {
      setTimeout(function () { resolve(clone(value)); }, 250);
    });
  }

  function fail(message, status) {
    return new Promise(function (resolve, reject) {
      setTimeout(function () { reject(new HO.ApiError(message, status || 400)); }, 250);
    });
  }

  function balance(data) {
    var earned = data.projects.reduce(function (sum, p) { return sum + (p.platesAwarded || 0); }, 0);
    var spent = data.orders.reduce(function (sum, o) { return o.status === 'cancelled' ? sum : sum + o.price; }, 0);
    return { earned: earned, spent: spent, balance: earned - spent };
  }

  function hours(data) {
    var total = data.projects.reduce(function (sum, p) { return sum + (p.hours || 0); }, 0);
    var daily = [0.5, 1.25, 0, 2, 1.5, 0.75, 1.1];
    return {
      total: total,
      week: daily.reduce(function (a, b) { return a + b; }, 0),
      today: daily[6],
      daily: daily.map(function (h, i) { return { date: daysAgo(6 - i), hours: h }; }),
      projects: data.projects.map(function (p) { return { name: p.hackatimeProject || p.name, hours: p.hours }; })
    };
  }

  function clean(input) {
    var out = {};
    ['name', 'description', 'repoUrl', 'demoUrl', 'hackatimeProject'].forEach(function (k) {
      out[k] = typeof input[k] === 'string' ? input[k].trim() : '';
    });
    out.type = input.type === 'hardware' ? 'hardware' : 'software';
    return out;
  }

  HO.mock = {
    reset: function () {
      save(seed());
    },
    api: {
      me: function () {
        var d = load();
        var b = balance(d);
        return respond({ user: d.user, balance: b.balance, earned: b.earned, spent: b.spent, checklist: d.checklist });
      },
      setChecklist: function (key, value) {
        var d = load();
        d.checklist[key] = !!value;
        save(d);
        return respond(d.checklist);
      },
      hours: function () {
        return respond(hours(load()));
      },
      projects: function () {
        return respond(load().projects);
      },
      createProject: function (input) {
        var d = load();
        var p = clean(input);
        if (!p.name) return fail('Your project needs a name.');
        var now = new Date().toISOString();
        var project = Object.assign(p, {
          id: 'proj_' + Date.now().toString(36), image: '', hours: 0, status: 'draft', platesAwarded: 0, reviewNote: '',
          createdAt: now, updatedAt: now
        });
        d.projects.unshift(project);
        save(d);
        return respond(project);
      },
      updateProject: function (id, input) {
        var d = load();
        var project = d.projects.find(function (p) { return p.id === id; });
        if (!project) return fail('Project not found.', 404);
        if (project.status === 'approved' || project.status === 'in_review') return fail('This project is locked while it is being reviewed or after approval.');
        var p = clean(input);
        if (!p.name) return fail('Your project needs a name.');
        Object.assign(project, p, { updatedAt: new Date().toISOString() });
        save(d);
        return respond(project);
      },
      uploadScreenshot: function (id, file) {
        var d = load();
        var project = d.projects.find(function (p) { return p.id === id; });
        if (!project) return fail('Project not found.', 404);
        if (project.status === 'approved' || project.status === 'in_review') return fail('This project is locked while it is being reviewed or after approval.');
        if (!file || HO.rules.imageTypes.indexOf(file.contentType) === -1) return fail('Screenshots must be PNG, JPG, WEBP or GIF.');
        if (Math.ceil(file.data.length * 3 / 4) > HO.rules.maxScreenshotBytes) return fail('That screenshot is too big. Keep it under 5 MB.');
        project.image = 'data:' + file.contentType + ';base64,' + file.data;
        project.updatedAt = new Date().toISOString();
        save(d);
        return respond(project);
      },
      submitProject: function (id, confirm) {
        var d = load();
        var project = d.projects.find(function (p) { return p.id === id; });
        if (!project) return fail('Project not found.', 404);
        if (project.status !== 'draft' && project.status !== 'changes_requested') return fail('This project was already submitted.');
        var missing = HO.rules.missing(project);
        if (missing.length) return fail('Before submitting, add: ' + missing.map(function (m) { return m.label.charAt(0).toLowerCase() + m.label.slice(1); }).join('; ') + '.');
        var agreed = HO.rules.confirmations.every(function (c) { return confirm && confirm[c.key] === true; });
        if (!agreed) return fail('Please tick every box to confirm your project follows the rules.');
        project.status = 'in_review';
        project.reviewNote = '';
        project.updatedAt = new Date().toISOString();
        save(d);
        return respond(project);
      },
      deleteProject: function (id) {
        var d = load();
        var project = d.projects.find(function (p) { return p.id === id; });
        if (!project) return fail('Project not found.', 404);
        if (project.status !== 'draft') return fail('Only drafts can be deleted.');
        d.projects = d.projects.filter(function (p) { return p.id !== id; });
        save(d);
        return respond({ ok: true });
      },
      explore: function () {
        return respond(EXPLORE);
      },
      shop: function () {
        return respond(SHOP);
      },
      orders: function () {
        return respond(load().orders);
      },
      placeOrder: function (itemId) {
        var d = load();
        var item = SHOP.find(function (i) { return i.id === itemId; });
        if (!item) return fail('That item is not in the shop.', 404);
        if (item.stock <= 0) return fail('Sorry, that item is out of stock.');
        if (balance(d).balance < item.price) return fail('You need more plates for this one. Keep building!');
        var order = { id: 'ord_' + Date.now().toString(36), itemId: item.id, itemName: item.name, price: item.price, status: 'pending', createdAt: new Date().toISOString() };
        d.orders.unshift(order);
        save(d);
        return respond(order);
      },
      loginUrl: function () {
        return null;
      },
      logout: function () {
        return respond({ ok: true });
      }
    }
  };
})();
