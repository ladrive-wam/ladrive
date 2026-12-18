/* ---------------------------------------------------------------- data */
const V = "static/videos/", P = "static/images/posters/";
const DEMOS = {
  hugsim: [
    { v: "demo/hugsim_1.mp4", p: "hugsim_1.jpg", k: "HUGSIM · nuScenes · hard", t: "Following the curve through an intersection" },
    { v: "demo/hugsim_2.mp4", p: "hugsim_2.jpg", k: "HUGSIM · KITTI-360 · hard", t: "Narrow residential street" },
    { v: "demo/hugsim_3.mp4", p: "hugsim_3.jpg", k: "HUGSIM · Waymo · hard", t: "Parked vans and traffic" },
    { v: "demo/hugsim_4.mp4", p: "hugsim_4.jpg", k: "HUGSIM · PandaSet · hard", t: "Boulevard with merging cars" },
  ],
  odyssey: [
    { v: "demo/odyssey_1.mp4", p: "odyssey_1.jpg", k: "Odyssey · reactive · 2× speed", t: "Urban drive with cyclists" },
    { v: "demo/odyssey_2.mp4", p: "odyssey_2.jpg", k: "Odyssey · reactive · 2× speed", t: "Long route, scene 2" },
    { v: "demo/odyssey_3.mp4", p: "odyssey_3.jpg", k: "Odyssey · reactive · 2× speed", t: "Long route, scene 3" },
    { v: "demo/odyssey_4.mp4", p: "odyssey_4.jpg", k: "Odyssey · reactive · 2× speed", t: "Long route, scene 4" },
  ],
  alpasim: [
    { v: "demo/alpasim_1.mp4", p: "alpasim_1.jpg", k: "AlpaSim · nuPlan track", t: "Scene 1" },
    { v: "demo/alpasim_2.mp4", p: "alpasim_2.jpg", k: "AlpaSim · nuPlan track", t: "Turning at an intersection" },
    { v: "demo/alpasim_3.mp4", p: "alpasim_3.jpg", k: "AlpaSim · nuPlan track", t: "Scene 3" },
    { v: "demo/alpasim_4.mp4", p: "alpasim_4.jpg", k: "AlpaSim · nuPlan track", t: "Scene 4" },
  ],
  navsim: [
    { v: "demo/navsim_1.mp4", p: "navsim_1.jpg", k: "NAVSIM · navtest", t: "Plan (red) vs human (green)" },
    { v: "demo/navsim_2.mp4", p: "navsim_2.jpg", k: "NAVSIM · navtest", t: "Scene 2" },
    { v: "demo/navsim_3.mp4", p: "navsim_3.jpg", k: "NAVSIM · navtest", t: "Scene 3" },
  ],
};
const VERSUS = {
  theirs: [
    { v: "hugsim/waymo_938501362409_medium.mp4", p: "h2h_waymo_938501362409_medium.jpg", k: "Waymo · medium", t: "Lane change behind a car" },
    { v: "hugsim/kitti360_0000_10320_medium.mp4", p: "h2h_kitti360_0000_10320_medium.jpg", k: "KITTI-360 · medium", t: "Junction left turn" },
    { v: "hugsim/pandaset_090_hard.mp4", p: "h2h_pandaset_090_hard.jpg", k: "PandaSet · hard", t: "Lane change, oncoming car" },
  ],
  hard: [
    { v: "hugsim/nuscenes_0167_hard.mp4", p: "h2h_nuscenes_0167_hard.jpg", k: "nuScenes · hard", t: "Scene 0167" },
    { v: "hugsim/waymo_100613054308_hard.mp4", p: "h2h_waymo_100613054308_hard.jpg", k: "Waymo · hard", t: "Scene 100613054308" },
    { v: "hugsim/kitti360_0000_8240_hard.mp4", p: "h2h_kitti360_0000_8240_hard.jpg", k: "KITTI-360 · hard", t: "Scene 0000_8240" },
    { v: "hugsim/pandaset_044_hard.mp4", p: "h2h_pandaset_044_hard.jpg", k: "PandaSet · hard", t: "Scene 044" },
  ],
};

/* ---------------------------------------------------------------- player */
function makePlayer(videoEl, thumbsEl, onSelect) {
  return function load(list) {
    thumbsEl.innerHTML = "";
    list.forEach((d, i) => {
      const b = document.createElement("button");
      b.className = "thumb"; b.type = "button";
      b.innerHTML = `<img src="${P + d.p}" alt="" loading="lazy"><span><small>${d.k}</small>${d.t}</span>`;
      b.addEventListener("click", () => select(i));
      thumbsEl.appendChild(b);
    });
    function select(i) {
      [...thumbsEl.children].forEach((c, j) => c.classList.toggle("is-active", i === j));
      const d = list[i];
      videoEl.poster = P + d.p; videoEl.src = V + d.v;
      videoEl.play().catch(() => {});
      if (onSelect) onSelect(d);
    }
    select(0);
  };
}

const demoLoad = makePlayer(
  document.getElementById("demo-video"), document.getElementById("demo-thumbs"),
  d => { document.getElementById("demo-kicker").textContent = d.k; document.getElementById("demo-title").textContent = d.t; }
);
const vsLoad = makePlayer(document.getElementById("vs-video"), document.getElementById("vs-thumbs"));

function chipGroup(id, attr, fn) {
  const box = document.getElementById(id);
  box.addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    [...box.children].forEach(x => x.classList.toggle("is-active", x === c));
    fn(c.dataset[attr]);
  });
}
chipGroup("bench-chips", "bench", k => demoLoad(DEMOS[k]));
chipGroup("vs-chips", "group", k => vsLoad(VERSUS[k]));
chipGroup("gal-chips", "img", src => { document.getElementById("gal-img").src = src; });
demoLoad(DEMOS.hugsim);
vsLoad(VERSUS.theirs);

/* ---------------------------------------------------------------- reveal + charts */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; el.classList.add("in"); io.unobserve(el);
    if (el.classList.contains("hbars")) {
      const lo = +el.dataset.min, hi = +el.dataset.max;
      el.querySelectorAll(".track i").forEach(i => {
        const v = parseFloat(i.style.getPropertyValue("--v"));
        i.style.width = Math.max(4, (v - lo) / (hi - lo) * 100) + "%";
      });
    }
    if (el.classList.contains("bench")) {
      const ours = +el.dataset.ours, prior = +el.dataset.prior;
      const co = 2 * Math.PI * 52, cp = 2 * Math.PI * 44;
      el.querySelector(".ring-ours").style.strokeDasharray = `${co * ours / 100} ${co}`;
      el.querySelector(".ring-prior").style.strokeDasharray = `${cp * prior / 100} ${cp}`;
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------------------------------------------------------------- nav, copy, lightbox, video power saving */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

document.getElementById("copy-bib").addEventListener("click", e => {
  navigator.clipboard.writeText(document.getElementById("bib").innerText).then(() => {
    e.target.textContent = "Copied"; setTimeout(() => (e.target.textContent = "Copy"), 1600);
  });
});

const lb = document.getElementById("lightbox");
document.querySelectorAll(".zoomable img").forEach(img => img.addEventListener("click", () => {
  lb.querySelector("img").src = img.src; lb.classList.add("open");
}));
lb.addEventListener("click", () => lb.classList.remove("open"));
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });

// pause off-screen videos
const vio = new IntersectionObserver(es => es.forEach(en => {
  const v = en.target; if (en.isIntersecting) v.play().catch(() => {}); else v.pause();
}), { threshold: 0.05 });
document.querySelectorAll("video").forEach(v => vio.observe(v));
