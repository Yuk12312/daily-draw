import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const deck = require("../deck.js");
const cal = require("../calendar.js");
const worker = await import("../worker/daily-draw-ai-preview.js");

function len(text) {
  return Array.from(String(text || "")).length;
}

function pairs(item) {
  const rows = [["primary", item.bridge]];
  if (item.bridges) {
    Object.keys(item.bridges).forEach((key) => rows.push([key, item.bridges[key]]));
  }
  return rows;
}

const all = deck.READINGS.concat(deck.FOOD_READINGS);
const ids = new Set();
const titles = new Set();
for (const item of all) {
  assert.equal(ids.has(item.id), false, "dup id " + item.id);
  assert.equal(titles.has(item.title), false, "dup title " + item.title);
  ids.add(item.id);
  titles.add(item.title);
  for (const [label, bridge] of pairs(item)) {
    const total = len(item.image) + len(bridge);
    assert.ok(total >= 80 && total <= 140, item.id + " " + label + " " + total);
    assert.equal(deck.hasBanned(item.image), "");
    assert.equal(deck.hasBanned(bridge), "");
  }
  assert.equal(deck.hasBanned(item.nudge), "");
  assert.equal(deck.hasBanned(item.title), "");
  assert.equal(item.image.startsWith("今日適合"), false);
  assert.equal(item.bridge.startsWith("今日適合"), false);
  assert.equal(item.nudge.startsWith("今日適合"), false);
  for (const topic of item.topics) {
    if (topic === "general" || topic === "food") continue;
    assert.ok(deck.lineFor(item, topic), item.id + " missing " + topic);
  }
}

function count(topic) {
  return deck.READINGS.filter((item) => item.topics.includes(topic)).length;
}

assert.ok(deck.READINGS.length >= 55);
assert.ok(deck.FOOD_READINGS.length >= 24);
assert.ok(count("romance") >= 12 && count("romance") <= 16, "romance " + count("romance"));
assert.ok(count("money") >= 12 && count("money") <= 16, "money " + count("money"));
assert.ok(count("study") >= 8);
assert.ok(count("family") >= 8);
assert.ok(count("home") >= 8);

assert.equal(deck.isFoodQuestion("食言"), false);
assert.equal(deck.isFoodQuestion("食堂同事"), false);
assert.equal(deck.isFoodQuestion("飲食習慣"), false);
assert.equal(deck.isFoodQuestion("靠山食山"), false);
assert.equal(deck.isFoodQuestion("食水費"), false);
assert.equal(deck.isFoodQuestion("午餐"), true);
assert.equal(deck.isFoodQuestion("今晚食咩"), true);
assert.equal(deck.isFoodQuestion("好肚餓"), true);
assert.equal(deck.isFoodQuestion("叫外賣"), true);
assert.equal(deck.isFoodQuestion("食言但今晚食飯"), true);

const conflict = deck.resolveIntent("想同佢拍拖", "打工");
assert.equal(conflict.conflict, true);
assert.equal(conflict.label, "姻緣");
assert.equal(conflict.deck, "general");
assert.deepEqual(conflict.topics, ["romance"]);

const both = deck.selectPool("轉工同拍拖邊樣先", "今日氣場");
assert.equal(both.mode, "and");
assert.ok(both.cards.length >= 1);
for (const card of both.cards) {
  assert.ok(card.topics.includes("work") && card.topics.includes("romance"), card.id);
}
const focus = deck.composeBridge(both.cards[0], both.intent.topics);
assert.match(focus, /打工只係附帶/);

const canteen = deck.resolveIntent("食堂同事", "今日氣場");
assert.equal(canteen.deck, "general");
assert.ok(canteen.topics.includes("work"));
assert.equal(deck.isFoodQuestion("食堂同事"), false);

const mealOverride = deck.resolveIntent("午餐食咩", "打工");
assert.equal(mealOverride.deck, "food");
assert.equal(mealOverride.label, "食咩");

const chipFood = deck.resolveIntent("", "今日食咩");
assert.equal(chipFood.deck, "food");
assert.equal(chipFood.conflict, false);

const empty = deck.selectPool("", "今日氣場");
assert.equal(empty.mode, "full");
assert.equal(empty.cards.length, deck.READINGS.length);

const first = deck.pickReading("今日氣場", "今日氣場", new Set(), () => 0.15);
const second = deck.pickReading("今日氣場", "今日氣場", new Set(), () => 0.85);
assert.notEqual(first.id, second.id);
const again = deck.pickReading("今日氣場", "今日氣場", new Set(), () => 0.15);
assert.equal(first.id, again.id);
assert.equal(deck.pickReading.length < 5, true);

const noon = cal.annotate(new Date("2026-11-30T04:00:00Z"), "act");
assert.equal(noon.key, "2026-11-30");
assert.equal(noon.lunar, "十月廿二");
assert.equal(noon.ganzhi, "戊申");
assert.equal(noon.weekday, "星期一");
assert.equal(noon.shichen, "午");
assert.equal(noon.solar, "");
assert.equal(noon.solarTag, "");
assert.equal(noon.line, "2026年11月30日 · 星期一 · 農曆十月廿二 · 戊申日 · 午時抽出");
assert.equal(noon.note, "午時抽出，氣場偏明，宜凡事講清楚、唔宜硬角。");

const snow = cal.annotate(new Date("2026-11-22T04:00:00Z"), "wait");
assert.equal(snow.solar, "小雪");
assert.equal(snow.solarTag, "小雪前後");
assert.equal(cal.annotate(new Date("2026-11-24T04:00:00Z"), "wait").solarTag, "小雪前後");
assert.equal(cal.annotate(new Date("2026-11-25T04:00:00Z"), "hold").solarTag, "");
assert.equal(cal.lookup("2026-01-01")[0], "十一月十三");
assert.equal(cal.lookup("2026-02-17")[0], "正月初一");
assert.equal(cal.lookup("2028-06-23")[0], "閏五月初一");
assert.equal(cal.lookup("2026-10-05")[1], "壬子");

const outside = cal.annotate(new Date("2031-01-01T04:00:00Z"), "act");
assert.equal(outside.inTable, false);
assert.equal(outside.lunar, "");
assert.equal(outside.line.includes("農曆"), false);

assert.equal(cal.hkParts(new Date("2026-11-29T15:59:00Z")).key, "2026-11-29");
assert.equal(cal.hkParts(new Date("2026-11-29T16:00:00Z")).key, "2026-11-30");
assert.equal(cal.annotate(new Date("2026-11-30T15:30:00Z"), "hold").shichen, "子");
assert.equal(cal.annotate(new Date("2026-11-29T16:30:00Z"), "act").shichen, "子");

const app = fs.readFileSync(new URL("../app.js", import.meta.url), "utf8");
const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = fs.readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const workerText = fs.readFileSync(new URL("../worker/daily-draw-ai-preview.js", import.meta.url), "utf8");
const wrangler = fs.readFileSync(new URL("../worker/wrangler.jsonc", import.meta.url), "utf8");
assert.match(app, /TITLE_HOLD_MS = 500/);
assert.match(app, /prefers-reduced-motion/);
assert.match(css, /prefers-reduced-motion/);
assert.match(html, /香港時間零晨重置/);
assert.match(app, /抽完未完/);
assert.doesNotMatch(app + html + css, /打賞|支付寶|alipay|娛樂開再/);
assert.match(wrangler, /daily-draw-ai-preview/);
assert.doesNotMatch(wrangler, /"name": "daily-draw-ai"/);
assert.match(workerText, /唔可改牌名/);
assert.match(workerText, /70 至 120 字/);
assert.match(worker.buildPrompt({
  theme: "打工",
  question: "轉工",
  title: "工位微風",
  stock: "原句",
  lunar: "十月廿二",
  ganzhi: "戊申",
  shichen: "午"
}), /牌名：工位微風/);

const goodReading = "螢幕開住三個未完成視窗，游標停喺其中一個未儲存的檔。今日打工只執這一件已開的事，其餘視窗先合上，唔使同時開新戰線，做完就可以收低，唔好再加。";
assert.ok(len(goodReading) >= 70 && len(goodReading) <= 120, len(goodReading));
const accepted = worker.acceptLayer({
  reading: goodReading,
  nudge: "覆一封最阻的信，覆完關通知。",
  bridge: "呢張牌同你的轉工念頭相遇，因為今日只係執已開的視窗。"
});
assert.equal(accepted.ok, true);
assert.equal(worker.acceptLayer({
  reading: goodReading,
  nudge: "保持正向",
  bridge: "一句"
}).ok, false);
assert.equal(worker.acceptLayer({ reading: "太短", nudge: "一句", bridge: "一句" }).ok, false);

console.log("accuracy tests ok", {
  general: deck.READINGS.length,
  food: deck.FOOD_READINGS.length,
  romance: count("romance"),
  money: count("money"),
  andPool: both.cards.length
});
