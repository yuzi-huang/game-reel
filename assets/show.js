"use strict";

const previewArticle = "https://mp.weixin.qq.com/s/ymr3X878B8oa2XP15CH8TQ";
const hy4Article = "https://mp.weixin.qq.com/s/JrQeiqx3PXBDSGish2IzwA";
const hy4Film = "https://weixin.qq.com/sph/AgccO2SORg";

const films = [
  {
    id: "city",
    title: "还雨",
    type: "赛博朋克叙事",
    engine: "Unreal Engine 5",
    model: "Astra 6.3",
    duration: 180,
    highlight: "一碗汤面，怎么多收了一笔雨水费？",
    description: "夜班校表员拿着小票，跟上雨街里的邮差七仔。线索一路穿过地下鱼市和回水工区，最后指向 240 米高的水权庭。",
    video: "videos/10-还雨.mp4",
    composition: "--width: 76%; --focus: 49%; --horizon: 16%; --mobile: 51%; --fade-start: 16%; --fade-end: 45%",
    chapters: [[0, "小满汤档"], [21, "雨街校表"], [46, "跟随邮差七仔"], [66.567, "下层鱼市"], [102.1, "回水工区"], [120.333, "安潮里互助台"], [148.9, "听雨间"], [155.633, "水权庭"]]
  },
  {
    id: "gate",
    title: "守山门",
    type: "即时战斗",
    engine: "Unreal Engine 5",
    model: "Opus 5.6",
    duration: 267.23,
    highlight: "大招落刀前的那一格漫画",
    description: "公孙杏提刀迎战石灯怪。上挑、横扫、回旋、下劈，四次出刀各有方向。大招时，镜头从眼神特写切到起跳，落刀的瞬间，整个庭院被刀光点亮。",
    featureLink: ["改前改后", "play/gate-compare.html", "compare"],
    video: "videos/06-守山门.mp4",
    composition: "--width: 69%; --focus: 34%; --horizon: 28%; --tablet: 18%; --mobile: 54%; --fade-end: 23%",
    chapters: [[0, "A6 · 带界面实战"], [46.04, "A1 · 角色走跑"], [92.06, "A2 · 四段连击"], [128.58, "A3 · 石灯怪还击"], [177.2, "A4 · 回旋群攻"], [211.22, "A5 · 大招演出"]]
  },
  {
    id: "lantern",
    title: "续灯",
    type: "古寺探索",
    engine: "Unreal Engine 5.8",
    model: "Opus 5.5 + Hy4",
    duration: 96.933,
    silent: true,
    highlight: "腾讯混元 Hy4 正式发布 · 主片重点案例",
    description: "发布主片用较长篇幅展示了这段提灯之旅。小沙弥穿过伏狼禅寺的山门，沿途检视狼刀和石碑，为回廊续上灯火，最后点亮千佛窟。",
    release: {
      source: "腾讯视频号",
      detail: "2026.11.04 · 主片 00:48",
      alt: "腾讯视频号的 Hy4 发布主片截图。小沙弥提灯跑过古寺，画面从线稿中逐渐显现。",
      link: ["观看主片", hy4Film]
    },
    links: [["腾讯发布主片", hy4Film], ["发布原文", hy4Article]],
    video: "videos/02-续灯.mp4",
    composition: "--width: 80%; --focus: 49%; --horizon: 12%; --mobile: 48%; --fade-start: 8%; --fade-end: 36%",
    chapters: [[0, "林间参道"], [4, "检视狼刀"], [20.5, "开山碑"], [35, "回廊续灯"], [48, "增长天王"], [57, "走进千佛窟"], [84, "佛前长明"]]
  },
  {
    id: "arcade",
    title: "QQ 复古游戏大厅",
    type: "怀旧街机",
    engine: "Three.js",
    model: "Opus 5.5 + Hy4",
    duration: 184.668,
    highlight: "腾讯混元 Hy4 正式发布重点案例",
    description: "发布稿里的「QQ 欢乐街机厅」把 2003 年的 QQ 游戏大厅搬进了 3D 空间。挑张圆凳坐下，就能玩 QQ 堂、连连看、音乐节奏机或斗地主。",
    release: {
      source: "腾讯混元公众号",
      detail: "2026.11.04 · 原文节选",
      alt: "《Hy4 正式发布，为真实生产力而生》中展示可实际游玩的“QQ 欢乐街机厅”的段落与视频封面。",
      link: ["阅读原文", hy4Article]
    },
    game: "play/arcade.html",
    links: [["发布原文", hy4Article]],
    video: "videos/03-QQ复古游戏大厅.mp4",
    composition: "--width: 80%; --focus: 51%; --horizon: 32%; --mobile: 50%; --fade-start: 11%; --fade-end: 39%",
    chapters: [[0, "走进街机厅"], [12, "主机 · QQ 堂"], [40, "主机 · 连连看"], [49, "泡泡对战"], [71, "连连看"], [99, "音乐节奏机"], [143, "斗地主"], [175, "机台模型"]]
  },
  {
    id: "snow",
    title: "暖雪",
    type: "休闲建造",
    engine: "Three.js",
    model: "Astra 6.3",
    duration: 60,
    highlight: "从第一间木屋到灯火满村",
    description: "沿溪搭一座小桥，在松林间挖一口温泉，再给木屋挂上灯笼。看雪乡从黄昏走到清晨，换个季节，去逛逛雨巷和花园。",
    game: "play/snow.html",
    video: "videos/09-暖雪.mp4",
    composition: "--width: 90%; --focus: 63%; --horizon: 44%; --mobile: 57%",
    chapters: [[0, "第一间木屋"], [13.6, "溪流与小桥"], [26.7, "雪夜到清晨"], [39.7, "雨巷"], [50, "花园"]]
  },
  {
    id: "goose",
    title: "赛鹅达",
    type: "第三人称冒险",
    engine: "Vibe Coding × Unity",
    model: "HY4P",
    credit: "团结引擎",
    duration: 29.605,
    highlight: "腾讯混元 Hy4 preview 发布主案例",
    description: "小企鹅在林间击退蘑菇怪、捡起苹果，用宝箱里的金钥匙唤醒石碑。从搭建森林到实现战斗和任务追踪，整个过程都在团结引擎里用对话完成。",
    release: {
      source: "腾讯混元公众号",
      detail: "2026.08.28 · 原文节选",
      alt: "《Hy4 preview 发布》中的“制作第三人称冒险游戏”段落，视频封面是林间探险的小企鹅。",
      link: ["阅读原文", previewArticle]
    },
    featureLink: ["发布原文", previewArticle, "article"],
    links: [
      ["魔搭社区", "https://modelscope.csdn.net/6a962ff42b83d06f0eca621d.html"],
      ["塔猴报道", "https://www.tahou.com/article/216277937871627269"]
    ],
    video: "videos/01-赛鹅达.mp4",
    composition: "--width: 77%; --focus: 39%; --horizon: 5%; --tablet: 35%; --mobile: 35%; --fade-end: 32%",
    chapters: [[0, "林间迎敌"], [4.5, "寻找苹果"], [10.5, "宝箱里的钥匙"], [16.5, "前往石碑"], [23.32, "激活石碑"]]
  },
  {
    id: "nine",
    title: "The Nine",
    type: "2D 横版射击",
    engine: "Cursor × Image 2",
    model: "Opus 4.8",
    credit: "HTML5 Canvas",
    duration: 117.767,
    highlight: "个人早期作品 · 全网累计播放超 3 万",
    description: "我用 Opus 4.8 花了 3 天，做出两关复古手绘风的横版游戏。穿过雨中的机械小镇，跳上移动平台，迎战喷着蒸汽的锅炉爵士。",
    game: "play/nine.html",
    links: [["B 站原视频", "https://b23.tv/eHFroQT"]],
    video: "videos/05-The Nine.mp4",
    composition: "--width: 76%; --focus: 57%; --horizon: 53%; --mobile: 56%; --fade-end: 34%",
    chapters: [[0, "墨水日报"], [5, "边境小镇"], [11, "街头骤雨"], [25, "跳跃平台"], [34, "多向射击"], [48, "多层视差"], [70, "商店对话"], [82, "锅炉爵士"], [99, "齿轮攻击"]]
  },
  {
    id: "garage",
    title: "DIY 车库",
    type: "车辆改装",
    engine: "Three.js",
    model: "Astra 6.2",
    duration: 148.39,
    highlight: "换一套轮毂，亲手画一身涂装",
    description: "走进车库，给两台跑车换上新车漆、轮毂和霓虹底灯。绕到车尾试试彩色尾烟，也可以拿起喷枪和焊枪，在车身上画出自己的图案。",
    game: "play/garage.html",
    video: "videos/08-DIY车库.mp4",
    composition: "--width: 69%; --focus: 18%; --horizon: 62%; --mobile: 50%; --fade-start: 11%; --fade-end: 31%",
    chapters: [[0, "车库漫游"], [20.9, "车漆与轮毂"], [39, "车底灯光"], [53.06, "尾烟特效"], [71.1, "贴画编辑"], [98.87, "切换车辆"], [121.86, "喷漆与电焊"]]
  },
  {
    id: "witch",
    title: "女巫酒契",
    type: "四人卡牌",
    engine: "Vibe Coding × UE 5.8",
    model: "Opus 5.5",
    credit: "Unreal Engine 5.8",
    duration: 60,
    highlight: "把《骗子酒馆》的诈唬玩法带进女巫的酒局",
    description: "上家扣下两张牌，声称都是四点。你会相信，还是当场翻牌？输家要收走整摞牌，再喝一杯酒。第四杯里，女巫会滴下毒药。",
    game: "play/witch.html",
    gameNote: "单人对战三名 AI",
    video: "videos/04-女巫酒契.mp4",
    composition: "--width: 68%; --focus: 39%; --horizon: 53%; --mobile: 50%; --fade-end: 28%",
    chapters: [[0, "酒馆入席"], [2.3, "洗牌与发牌"], [11, "检视花牌"], [15, "盖牌报点"], [20.5, "质疑与翻牌"], [24.5, "认罚喝酒"], [27, "第二轮"], [44, "再次出牌"]]
  },
  {
    id: "overrail",
    title: "越轨狂飙",
    type: "风格化赛车",
    engine: "团结引擎",
    model: "Astra 6.3",
    duration: 60,
    highlight: "把赛道从路面铺到墙上",
    description: "开上晴湾市的空中快线，沿着弧墙加速。跃过断桥，在半空横转车身，落回跨海高轨，穿过巨大的光伏环，冲向发电港。",
    video: "videos/07-越轨狂飙.mp4",
    composition: "--width: 96%; --focus: 66%; --horizon: 44%; --mobile: 76%",
    chapters: [[0, "晴湾起跑"], [7.15, "贴墙飞驰"], [11.1, "空中横转"], [23.7, "跨海接轨"], [34, "穿越光伏环"], [50.5, "冲向发电港"]]
  }
];

const reel = {
  id: "reel",
  title: "60 秒集锦",
  video: "assets/reel.mp4",
  duration: 60,
  chapters: films.map((film, index) => [index * 6, film.title])
};

const byId = id => document.getElementById(id);
const twoDigits = value => String(value).padStart(2, "0");
function clock(seconds) {
  const whole = Math.max(0, Math.round(seconds));
  return twoDigits(Math.floor(whole / 60)) + ":" + twoDigits(whole % 60);
}
function setProgress(element, fraction) {
  element.style.setProperty("--progress", (fraction * 100) + "%");
}
function setControl(button, icon, label) {
  button.querySelector("i").className = "icon " + icon;
  button.title = label;
  button.setAttribute("aria-label", label);
}

const includedIntros = JSON.parse(byId("savedIntros").textContent);
const phoneEdition = matchMedia("(pointer: coarse)").matches;
const coverPath = phoneEdition ? "assets/phone/" : "assets/";
const comparison = byId("comparison");
const releaseViewer = byId("releaseViewer");
const releasePreview = byId("releasePreview");
const theater = byId("theater");
const video = byId("video");
const seek = byId("seek");
const volume = byId("volume");
const chapters = byId("chapters");
const continuous = byId("continuous");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const portrait = matchMedia("(max-aspect-ratio: 4/5)");
const total = films.reduce((sum, film) => sum + film.duration, 0);
byId("totals").textContent = films.length + " 部　·　" + clock(total);
byId("playableCount").textContent = films.filter(film => film.game).length + " 款可试玩";
byId("indexEnd").textContent = twoDigits(films.length);
byId("openRelease").href = hy4Film;

function gamePath(film) {
  if (phoneEdition && (film.id === "nine" || film.id === "witch")) {
    return "play/" + film.id + "-touch.html";
  }
  return film.game;
}

let selected = -1;
function showIntro() {
  const film = films[selected];
  const intro = includedIntros[film.id] || film;
  for (const [id, text] of [["highlight", intro.highlight], ["synopsis", intro.description]]) {
    byId(id).textContent = text;
    byId(id).hidden = !text;
  }
  byId("intro").scrollTop = 0;
}

const items = films.map((film, index) => {
  const art = new Image();
  art.alt = "";
  art.src = "assets/" + film.id + "-tile.webp";
  art.style.cssText = film.composition;
  byId("artwork").append(art);

  const li = document.createElement("li");
  li.dataset.id = film.id;
  li.innerHTML = '<button class="tile"><span class="picture">' +
    '<img alt="" draggable="false"><time></time>' +
    '<span class="peek"><i class="icon play" aria-hidden="true"></i></span>' +
    '</span><span class="tile-caption"><span class="tile-title"></span>' +
    '<span class="tile-model"></span><span class="tile-credit"></span></span></button>';
  const button = li.querySelector("button");
  button.querySelector("img").src = "assets/" + film.id + "-tile.webp";
  button.querySelector("time").textContent = clock(film.duration);
  button.querySelector(".tile-title").textContent = film.title;
  button.querySelector(".tile-model").textContent = film.model;
  button.querySelector(".tile-credit").textContent = film.credit || film.engine;
  button.addEventListener("click", () => {
    if (index === selected) {
      openFilm(film);
      return;
    }
    feature(index);
    if (phoneEdition || byId("featureTitle").getBoundingClientRect().top < 0) {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "instant" : "smooth" });
    }
  });
  if (film.game) {
    const game = document.createElement("a");
    game.className = "game-shortcut";
    game.innerHTML = '<i class="icon gamepad" aria-hidden="true"></i>';
    game.href = gamePath(film);
    game.target = phoneEdition ? "_self" : "_blank";
    game.rel = "noopener";
    game.title = "网页试玩《" + film.title + "》" + (film.gameNote ? " · " + film.gameNote : "");
    game.setAttribute("aria-label", game.title);
    li.append(game);
  }
  byId("films").append(li);
  return { art, button };
});

function showRelease(film) {
  const release = film.release;
  byId("highlight").classList.toggle("published", Boolean(release));
  releasePreview.hidden = !release;
  if (!release) return;
  byId("releaseLabel").textContent = release.source;
  byId("releaseThumb").src = "assets/" + film.id + "-release.webp";
  releasePreview.title = "放大查看《" + film.title + "》发布截图";
  releasePreview.setAttribute("aria-label", releasePreview.title);
}
releasePreview.onclick = () => {
  const { title, release } = films[selected];
  byId("releaseTitle").textContent = "《" + title + "》发布截图";
  byId("releaseImage").src = byId("releaseThumb").src;
  byId("releaseImage").alt = release.alt;
  byId("releaseInfo").textContent = release.source + " · " + release.detail;
  byId("releaseLink").querySelector("span").textContent = release.link[0];
  byId("releaseLink").href = release.link[1];
  releaseViewer.showModal();
};
releaseViewer.onclick = event => {
  if (event.target !== releaseViewer) return;
  const box = releaseViewer.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) releaseViewer.close();
};

function showLinks(film) {
  const game = byId("tryGame");
  game.hidden = !film.game;
  if (film.game) {
    game.href = gamePath(film);
    game.target = phoneEdition ? "_self" : "_blank";
    game.title = film.gameNote || "打开《" + film.title + "》网页版";
    const action = phoneEdition ? "触屏试玩" : "网页试玩";
    game.querySelector("span").textContent = film.gameNote ? "单人试玩" : action;
  } else game.removeAttribute("href");

  const link = byId("caseLink");
  link.hidden = !film.featureLink;
  if (film.featureLink) {
    const [text, url, icon] = film.featureLink;
    link.href = url;
    link.target = phoneEdition && url.startsWith("play/") ? "_self" : "_blank";
    link.querySelector("span").textContent = text;
    link.querySelector("i").className = "icon " + icon;
  } else link.removeAttribute("href");
  byId("compareFilm").hidden = film.id !== "lantern";
  const references = byId("references");
  references.replaceChildren();
  references.hidden = !film.links;
  for (const [label, url] of film.links || []) {
    const anchor = document.createElement("a");
    anchor.className = "ref";
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.textContent = label;
    const icon = document.createElement("i");
    icon.className = "icon outgoing";
    icon.setAttribute("aria-hidden", "true");
    anchor.append(icon);
    references.append(anchor);
  }
}
function feature(index) {
  if (index === selected) return;
  const firstRender = selected === -1;
  selected = index;
  const film = films[index];
  const cover = items[index].art;
  if (!cover.dataset.loaded) {
    cover.src = coverPath + film.id + ".webp";
    cover.dataset.loaded = "true";
  }
  items.forEach(({art, button}, i) => {
    const active = i === index;
    art.classList.toggle("active", active);
    button.setAttribute("aria-current", String(active));
    button.setAttribute("aria-label", (active ? "播放" : "查看") + "《" + films[i].title + "》，AI 模型 " + films[i].model);
  });
  byId("stage").dataset.id = film.id;
  byId("featureTitle").textContent = film.title;
  byId("featureType").textContent = film.type;
  byId("engine").textContent = film.engine;
  byId("featureModel").textContent = film.model;
  byId("featureTime").textContent = clock(film.duration);
  showIntro();
  showRelease(film);
  showLinks(film);
  byId("indexNow").textContent = twoDigits(index + 1);
  setProgress(byId("indexLine"), (index + 1) / films.length);
  if (!firstRender && location.hash !== "#" + film.id) {
    history.replaceState(null, "", "#" + film.id);
  }
  if (!reduceMotion.matches && !firstRender) {
    byId("details").animate(
      [{ opacity: .35, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 230, easing: "ease-out" }
    );
  }
}
function browseBy(direction) {
  feature((selected + direction + films.length) % films.length);
}
function selectLinkedFilm() {
  const index = films.findIndex(film => film.id === location.hash.slice(1));
  feature(index >= 0 ? index : 0);
}
selectLinkedFilm();
window.addEventListener("hashchange", selectLinkedFilm);
byId("previous").onclick = () => browseBy(-1);
byId("next").onclick = () => browseBy(1);
byId("playTitle").onclick = () => openFilm(films[selected]);
byId("playAll").onclick = () => openFilm(films[0], true);
byId("showReel").onclick = () => openFilm(reel);
byId("compareFilm").onclick = () => comparison.showModal();
byId("playLantern").onclick = () => {
  comparison.close();
  openFilm(films.find(film => film.id === "lantern"));
};
for (const dialog of [comparison, releaseViewer]) {
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
}

let startPoint;
byId("stage").addEventListener("touchstart", event => {
  startPoint = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
byId("stage").addEventListener("touchcancel", () => { startPoint = null; });
byId("stage").addEventListener("touchend", event => {
  if (!startPoint) return;
  const endPoint = event.changedTouches[0];
  const dx = endPoint.clientX - startPoint.clientX;
  const dy = endPoint.clientY - startPoint.clientY;
  if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.8)) browseBy(dx < 0 ? 1 : -1);
  startPoint = null;
}, {passive: true});

function releaseVideo() {
  video.pause();
  video.removeAttribute("src");
  video.load();
}

let current = null;
let chapterIndex = -1;
let wasFullscreen = false;
let waitTimer;
let hideTimer;
const inSequence = () => continuous.getAttribute("aria-checked") === "true";
function keepChapterVisible() {
  if (!theater.open || chapters.hidden) return;
  chapters.children[chapterIndex]?.scrollIntoView({block: "nearest"});
}
function setMenu(open) {
  chapters.hidden = !open && !theater.classList.contains("stacked");
  byId("chapterButton").setAttribute("aria-expanded", String(open));
  if (open) keepChapterVisible();
}
function layoutPlayer() {
  const stacked = portrait.matches && !document.fullscreenElement;
  theater.classList.toggle("stacked", stacked);
  byId("chapterButton").hidden = stacked;
  byId("chapterHeading").hidden = !stacked;
  setMenu(false);
  keepChapterVisible();
}
portrait.addEventListener("change", layoutPlayer);
function findChapter(time) {
  let index = current.chapters.length - 1;
  while (index > 0 && time < current.chapters[index][0]) index--;
  return index;
}
function seekTo(time) {
  if (!current) return;
  video.currentTime = Math.max(0, Math.min(Number(seek.max), time));
  syncTime();
}
function jumpToChapter(index) {
  const entry = current.chapters[index];
  if (!entry) return;
  setMenu(false);
  seekTo(entry[0]);
  playVideo();
}
function buildChapters() {
  chapterIndex = -1;
  chapters.replaceChildren();
  byId("ticks").replaceChildren();
  current.chapters.forEach(([time, title], index) => {
    const button = document.createElement("button");
    const preview = new Image();
    preview.alt = "";
    preview.src = current === reel
      ? "assets/" + films[index].id + "-tile.webp"
      : "assets/" + current.id + "-chapters.webp";
    if (current !== reel) {
      preview.style.objectPosition = "center " + 100 * index / (current.chapters.length - 1) + "%";
    }
    const stamp = document.createElement("time");
    stamp.textContent = clock(time);
    button.append(preview, title, stamp);
    button.onclick = () => {
      jumpToChapter(index);
      if (chapters.hidden) byId("chapterButton").focus({preventScroll: true});
    };
    chapters.append(button);
    if (index > 0) {
      const mark = document.createElement("span");
      mark.style.left = time / current.duration * 100 + "%";
      byId("ticks").append(mark);
    }
  });
}
function syncTime() {
  if (!current) return;
  const time = video.currentTime;
  seek.value = time;
  setProgress(seek, time / Number(seek.max));
  byId("elapsed").textContent = clock(video.ended ? Number(seek.max) : Math.floor(time));
  const index = findChapter(time);
  if (index !== chapterIndex) {
    chapterIndex = index;
    const title = current.chapters[index][1];
    byId("chapterTitle").textContent = title;
    Array.from(chapters.children).forEach((button, i) => button.setAttribute("aria-current", String(i === index)));
    keepChapterVisible();
    const position = current === reel ? index : films.indexOf(current);
    byId("filmPosition").textContent = twoDigits(position + 1) + " / " + twoDigits(films.length);
    byId("skipBack").disabled = position === 0;
    byId("skipNext").disabled = position === films.length - 1;
    if (current === reel) {
      byId("reelLabel").textContent = title;
      byId("fullClip").setAttribute("aria-label", "观看《" + title + "》完整版");
    }
  }
  byId("reelLabel").hidden = current !== reel || time - current.chapters[index][0] > 2.4;
}
function waiting(active) {
  clearTimeout(waitTimer);
  byId("waiting").hidden = true;
  if (active) waitTimer = setTimeout(() => { byId("waiting").hidden = false; }, 350);
}
function failed() {
  waiting(false);
  byId("resume").hidden = true;
  byId("message").hidden = false;
  byId("failure").textContent = "视频加载失败，请检查视频文件或换用支持 MP4 的浏览器。";
}
function syncPlayback() {
  const paused = video.paused;
  const label = video.ended ? "重新播放" : paused ? "播放" : "暂停";
  setControl(byId("togglePlay"), paused ? "play" : "pause", label);
  setControl(byId("resume"), video.ended ? "replay" : "play", label);
  byId("resume").hidden = !paused || !byId("message").hidden;
  revealControls();
}
function playVideo() {
  const source = video.src;
  video.play().catch(error => {
    if (!theater.open || source !== video.src || error.name === "AbortError") return;
    waiting(false);
    if (error.name === "NotAllowedError") syncPlayback();
    else failed();
  });
}
function togglePlay() {
  if (video.paused) playVideo();
  else video.pause();
}
function openFilm(film, sequence = false) {
  if (!theater.open) {
    wasFullscreen = Boolean(document.fullscreenElement);
    theater.showModal();
  }
  if (current) releaseVideo();
  current = film;
  if (film !== reel) feature(films.indexOf(film));
  byId("filmTitle").textContent = film.title;
  byId("sound").hidden = Boolean(film.silent);
  byId("silentFilm").hidden = !film.silent;
  byId("fullClip").hidden = film !== reel;
  byId("chapterHeading").textContent = film === reel ? "集锦片段" : "视频章节";
  byId("message").hidden = true;
  byId("resume").hidden = true;
  continuous.hidden = film === reel;
  continuous.setAttribute("aria-checked", String(sequence && film !== reel));
  setControl(byId("skipBack"), "track-back", film === reel ? "上一段" : "上一部");
  setControl(byId("skipNext"), "track-next", film === reel ? "下一段" : "下一部");
  seek.max = film.duration;
  byId("duration").textContent = clock(film.duration);
  layoutPlayer();
  buildChapters();
  syncTime();
  revealControls();
  waiting(true);
  video.src = film.video;
  playVideo();
}
function skip(direction) {
  if (current === reel) {
    jumpToChapter(chapterIndex + direction);
  } else {
    const target = films[films.indexOf(current) + direction];
    if (target) openFilm(target, inSequence());
  }
}
video.onended = () => {
  if (inSequence() && current !== films[films.length - 1]) skip(1);
  else {
    syncTime();
    syncPlayback();
  }
};
video.onplay = syncPlayback;
video.onpause = syncPlayback;
video.onplaying = () => waiting(false);
video.oncanplay = () => waiting(false);
video.onwaiting = () => waiting(true);
video.ontimeupdate = syncTime;
video.onloadedmetadata = () => {
  if (!current || !Number.isFinite(video.duration)) return;
  seek.max = video.duration;
  byId("duration").textContent = clock(video.duration);
};
video.onerror = () => { if (theater.open && current) failed(); };
video.onclick = togglePlay;
byId("togglePlay").onclick = togglePlay;
byId("resume").onclick = togglePlay;
byId("skipBack").onclick = () => skip(-1);
byId("skipNext").onclick = () => skip(1);
byId("fullClip").onclick = () => openFilm(films[findChapter(video.currentTime)]);
byId("retry").onclick = () => openFilm(current, inSequence());
byId("back").onclick = () => theater.close();
continuous.onclick = () => continuous.setAttribute("aria-checked", String(!inSequence()));
theater.oncancel = event => {
  if (!chapters.hidden && !theater.classList.contains("stacked")) {
    event.preventDefault();
    setMenu(false);
    byId("chapterButton").focus();
  }
};
theater.onclose = () => {
  if (theater.open) return;
  current = null;
  waiting(false);
  clearTimeout(hideTimer);
  if (!wasFullscreen && document.fullscreenElement) document.exitFullscreen();
  setMenu(false);
  releaseVideo();
};

seek.oninput = () => seekTo(Number(seek.value));
const tip = byId("seekTip");
seek.onpointermove = event => {
  const bounds = seek.getBoundingClientRect();
  const x = Math.min(bounds.width, Math.max(0, event.clientX - bounds.left));
  const time = x / bounds.width * Number(seek.max);
  tip.textContent = clock(time) + "　" + current.chapters[findChapter(time)][1];
  tip.hidden = false;
  const edge = tip.offsetWidth / 2;
  tip.style.left = Math.min(bounds.width - edge, Math.max(edge, x)) + "px";
};
seek.onpointerleave = () => { tip.hidden = true; };
byId("chapterButton").onclick = () => setMenu(chapters.hidden);
theater.addEventListener("pointerdown", event => {
  if (!event.target.closest("#chapterButton, #chapters")) setMenu(false);
});
function toggleMute() {
  if (video.volume === 0) {
    video.volume = .8;
    video.muted = false;
  } else video.muted = !video.muted;
}
function syncVolume() {
  const level = video.muted ? 0 : video.volume;
  volume.value = level;
  setProgress(volume, level);
  setControl(byId("mute"), !level ? "silent" : level < .5 ? "volume-low" : "volume", level ? "静音 (M)" : "打开声音 (M)");
}
volume.oninput = () => {
  video.volume = Number(volume.value);
  video.muted = false;
};
byId("mute").onclick = toggleMute;
video.onvolumechange = syncVolume;
video.volume = Number(volume.value);
syncVolume();

function revealControls() {
  clearTimeout(hideTimer);
  theater.classList.remove("quiet");
  if (!theater.open || video.paused || !theater.classList.contains("immersive")) return;
  hideTimer = setTimeout(() => {
    if (!video.paused && chapters.hidden && !theater.querySelector("input:hover, button:hover")) {
      theater.classList.add("quiet");
    }
  }, 2550);
}
function fullscreenState() {
  const full = Boolean(document.fullscreenElement);
  theater.classList.toggle("immersive", full);
  layoutPlayer();
  setControl(byId("expand"), full ? "shrink" : "expand", full ? "退出全屏" : "全屏展示");
  setControl(byId("playerExpand"), full ? "shrink" : "expand", full ? "退出全屏 (F)" : "全屏播放 (F)");
  revealControls();
}
async function toggleFullscreen() {
  if (!document.fullscreenEnabled) {
    if (theater.open && video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    return;
  }
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullscreenState();
  }
}
byId("expand").hidden = !document.fullscreenEnabled;
byId("playerExpand").hidden = !document.fullscreenEnabled && !video.webkitEnterFullscreen;
byId("expand").onclick = toggleFullscreen;
byId("playerExpand").onclick = toggleFullscreen;
document.onfullscreenchange = fullscreenState;
theater.addEventListener("pointermove", revealControls);
theater.addEventListener("pointerdown", revealControls);
theater.addEventListener("focusin", revealControls);
document.addEventListener("keydown", event => {
  if (comparison.open || releaseViewer.open) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
  const key = event.key.toLowerCase();
  if (key === "f") {
    toggleFullscreen();
    return;
  }
  if (theater.open) {
    revealControls();
    if (key === "m" && !current.silent) toggleMute();
    if (key === " " && !event.target.matches("button:focus-visible")) {
      event.preventDefault();
      togglePlay();
    }
    if (event.target.matches("input")) return;
    if (key === "arrowleft" || key === "arrowright") {
      event.preventDefault();
      seekTo(video.currentTime + (key === "arrowleft" ? -5 : 5));
    }
  } else if (key === "arrowleft" || key === "arrowright") {
    event.preventDefault();
    browseBy(key === "arrowleft" ? -1 : 1);
    if (event.target.closest(".tile")) items[selected].button.focus();
  }
});
