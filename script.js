(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var P = [
    { n: "Sofa Chair", c: "Chair", r: "4.9", p: 200, img: "chair", t: "latest best", col: ["#d9d4d2", "#4a2c24", "#111", "#c92d2d"] },
    { n: "Vase", c: "Decor", r: "5.0", p: 40, img: "vase", t: "latest featured", col: ["#8a5a3a", "#4a2c24", "#2fc030", "#555"] },
    { n: "Wooden Table", c: "Table", r: "4.8", p: 120, img: "table", t: "latest best featured", col: ["#c9a27e", "#4a2c24", "#111", "#5a4540"] },
    { n: "Accent Chair", c: "Chair", r: "4.7", p: 220, img: "seating", t: "best featured", col: ["#d9d4d2", "#111", "#8a5a3a"], extra: 1 },
    { n: "Stool Table Set", c: "Table", r: "4.6", p: 150, img: "tables", t: "featured", col: ["#c9a27e", "#4a2c24"], extra: 1 },
    { n: "Gallery Art Panel", c: "Decor", r: "4.9", p: 95, img: "decor", t: "best", col: ["#b8ad9c", "#4a2c24", "#111"], extra: 1 }
  ];
  var st = { f: "latest", more: false };

  function prod(d) {
    return '<article class="pc"><div class="ph"><img src="assets/images/' + d.img + '.jpg" alt="' + d.n + '" loading="lazy"></div>' +
      '<div class="pm"><span>' + d.c + '</span><span><span style="color:#F6D90B">★</span> ' + d.r + '</span></div><h3>' + d.n + '</h3>' +
      '<div class="sw" role="group" aria-label="Colour options">' + d.col.map(function (c, i) {
        return '<button style="background:' + c + '" aria-label="Colour ' + (i + 1) + '" aria-pressed="' + (i === 0) + '"></button>';
      }).join("") + '</div><p class="price">$' + d.p + '</p></article>';
  }
  function renderP() {
    var list = P.filter(function (d) {
      return (st.f === "all" || d.t.indexOf(st.f) > -1) && (st.more || !d.extra);
    });
    $("#grid").innerHTML = list.length ? list.map(prod).join("") : "<p>No products in this group yet.</p>";
  }
  document.querySelectorAll(".pill").forEach(function (b) {
    b.addEventListener("click", function () {
      st.f = b.dataset.f;
      document.querySelectorAll(".pill").forEach(function (x) { x.classList.toggle("on", x === b); });
      renderP();
    });
  });
  $("#more").addEventListener("click", function (e) {
    st.more = !st.more; e.target.textContent = st.more ? "View Less" : "View More"; renderP();
  });
  $("#grid").addEventListener("click", function (e) {
    var b = e.target.closest(".sw button"); if (!b) return;
    b.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
  });

  var imgs = document.querySelectorAll("#gal img"), gi = 0;
  function show(n) { imgs[gi].hidden = true; gi = (n + imgs.length) % imgs.length; imgs[gi].hidden = false; }
  $("#prev").addEventListener("click", function () { show(gi - 1); });
  $("#next").addEventListener("click", function () { show(gi + 1); });

  var T = [
    ["Alex Benjamin", "p1", "I'm absolutely thrilled with my new Sofa Chair from your company! The quality is exceptional."],
    ["Alex Jonathan", "p2", "I'm absolutely thrilled with my new Sofa Chair from your company! The quality is exceptional."],
    ["Alex Benjamin", "p1", "Delivery was quick and the wooden table looks even better in my living room than in the photos."],
    ["Alex Jonathan", "p2", "The vase and wall art gave our space the warm, finished look we wanted. Great service too."]
  ];
  $("#track").innerHTML = T.map(function (t) {
    return '<article class="tc"><img src="assets/images/' + t[1] + '.jpg" alt="' + t[0] + '"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><h3>' + t[0] + '</h3><p>' + t[2] + '</p></article>';
  }).join("");
  var track = $("#track"), dots = $("#dots");
  dots.innerHTML = T.map(function (_, i) { return '<button role="tab" aria-label="Testimonial ' + (i + 1) + '" aria-selected="' + (i === 0) + '"></button>'; }).join("");
  var cards = track.children;
  function go(i) { track.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: "smooth" }); }
  dots.addEventListener("click", function (e) {
    var i = Array.prototype.indexOf.call(dots.children, e.target.closest("button")); if (i > -1) go(i);
  });
  track.addEventListener("scroll", function () {
    var w = cards[0].offsetWidth + 28, i = Math.min(T.length - 1, Math.round(track.scrollLeft / w));
    Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute("aria-selected", k === i); });
  }, { passive: true });

  var F = [
    ["What types of furniture do you offer?", "Seating, tables and decor, including chairs, sofas, ottomans, dining, side and coffee tables, artworks, mirrors and vases."],
    ["How do i track my order?", "Once your order ships we email you a tracking link. Open it any time to see where your delivery is."],
    ["What is your warrant policy?", "We offer 2 years warranty on all our furniture products. The warranty covers defects in materials and workmanship."],
    ["Can I return or exchange an item?", "Yes. Contact us to start a return or exchange, and we will guide you through the next steps."]
  ];
  var acc = $("#acc");
  acc.innerHTML = F.map(function (f, i) {
    return '<div class="fi' + (i === 2 ? " open" : "") + '"><h3><button aria-expanded="' + (i === 2) + '" aria-controls="a' + i + '">' + f[0] + '<span class="pm2" aria-hidden="true">' + (i === 2 ? "⌄" : "+") + '</span></button></h3><div class="a" id="a' + i + '"><div>' + f[1] + '</div></div></div>';
  }).join("");
  acc.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var item = b.closest(".fi"), open = !item.classList.contains("open");
    acc.querySelectorAll(".fi").forEach(function (x) {
      var o = x === item && open;
      x.classList.toggle("open", o);
      x.querySelector("button").setAttribute("aria-expanded", o);
      x.querySelector(".pm2").textContent = o ? "⌄" : "+";
    });
  });

  var burger = document.querySelector(".burger"), menu = $("#menu");
  function m(o) { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu"); }
  burger.addEventListener("click", function () { m(burger.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) m(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") m(false); });
  $("#yr").textContent = new Date().getFullYear();
  renderP();
})();
