/**
 * PREVIEW ONLY. Do not deploy this over production Worker `daily-draw-ai` (currently v4).
 * Deploy, when Yuk asks, as a separate Worker named `daily-draw-ai-preview`.
 * The static site still posts to the existing endpoint until that preview is pointed at on purpose.
 *
 * Input JSON: theme, question, title, stock, lunar, ganzhi, shichen, and optional solar / dayLine.
 * Output JSON: { ok, reading: { reading, nudge, bridge } } — never a new title or glyph.
 */
const BANNED = ["今日適合", "保持正向", "相信自己", "一切都會好", "對自己溫柔", "你值得更好", "改運", "必合", "必升", "中獎"];

const PROMPT_TEMPLATE = [
  "你係「每日一抽」嘅粵語解讀寫手，唔係聊天機械人。呢度係趣味娛樂占卜，唔係科學預測，亦唔係專業諮詢。",
  "",
  "你要解的係已經抽出來嘅一張牌，唔可改牌名或 glyph，唔可撰新牌。",
  "主題：{{theme}}",
  "一念：{{question}}",
  "牌名：{{title}}",
  "原解讀：{{stock}}",
  "日辰：{{lunar}} · {{ganzhi}} · {{shichen}}",
  "",
  "只輸出 JSON：{\"reading\":\"...\",\"nudge\":\"...\",\"bridge\":\"...\"}",
  "reading 先寫一句意象（要有物件同動作），再寫一句對題。總共 70 至 120 字。nudge 係一件十分鐘內做到嘅細動作。bridge 一句講明點解呢張牌同今日一念相遇。",
  "",
  "禁止：保持正向、相信自己、一切都會好、你值得更好、對自己溫柔啲、今日適合開頭。",
  "禁止：醫療、法律、投資指令；保證成功、複合、中獎數字；抄襲任何版權牌組名義。",
  "用粵語口語，靈性但唔好裝神弄鬼。"
].join("\n");

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type"
    }
  });
}

function fillPrompt(input) {
  const map = {
    theme: input.theme || "今日氣場",
    question: input.question || "",
    title: input.title || "",
    stock: input.stock || "",
    lunar: input.lunar || "",
    ganzhi: input.ganzhi || "",
    shichen: input.shichen || ""
  };
  return PROMPT_TEMPLATE.replace(/\{\{(\w+)\}\}/g, function (_, key) {
    return map[key] != null ? String(map[key]) : "";
  });
}

function bannedHit(text) {
  const value = String(text || "");
  for (let i = 0; i < BANNED.length; i++) {
    if (value.indexOf(BANNED[i]) !== -1) return BANNED[i];
  }
  if (value.trim().indexOf("今日適合") === 0) return "今日適合";
  return "";
}

function parseModelJson(content) {
  const raw = String(content || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(raw.slice(start, end + 1));
  } catch (e) {
    return null;
  }
}

function modelText(result) {
  if (!result) return "";
  if (result.choices && result.choices[0] && result.choices[0].message) {
    return result.choices[0].message.content || "";
  }
  if (typeof result.response === "string") return result.response;
  return "";
}

export function buildPrompt(input) {
  return fillPrompt(input || {});
}

export function acceptLayer(parsed) {
  if (!parsed || typeof parsed !== "object") return { ok: false, error: "json" };
  const reading = String(parsed.reading || "").trim();
  const nudge = String(parsed.nudge || "").trim();
  const bridge = String(parsed.bridge || "").trim();
  if (!reading || !nudge || !bridge) return { ok: false, error: "empty" };
  const hit = bannedHit(reading) || bannedHit(nudge) || bannedHit(bridge);
  if (hit) return { ok: false, error: "banned" };
  const size = Array.from(reading).length;
  if (size < 70 || size > 120) return { ok: false, error: "length" };
  return { ok: true, reading: { reading: reading, nudge: nudge, bridge: bridge } };
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return json({ ok: true });
    if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
    let input = null;
    try {
      input = await request.json();
    } catch (e) {
      input = null;
    }
    if (!input || !input.title || !input.stock || !input.question) {
      return json({ ok: false, error: "missing-fields" }, 400);
    }
    const prompt = fillPrompt(input);
    let result = null;
    try {
      result = await env.AI.run("@cf/google/gemma-4-26b-a4b-it", {
        messages: [
          { role: "system", content: "你只輸出一個 JSON 物件，唔好加解釋。" },
          { role: "user", content: prompt }
        ],
        chat_template_kwargs: { enable_thinking: false }
      });
    } catch (e) {
      return json({ ok: false, error: "ai" }, 502);
    }
    const accepted = acceptLayer(parseModelJson(modelText(result)));
    if (!accepted.ok) return json({ ok: false, error: accepted.error }, 422);
    return json({
      ok: true,
      source: "preview",
      title: input.title,
      reading: accepted.reading
    });
  }
};
