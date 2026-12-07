import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({})); const target = typeof body.target === "string" ? body.target : "今晡日愛在屋下上班。"; const key = process.env.OPENAI_API_KEY;
  if (key) { try { const response = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.5, response_format: { type: "json_object" }, messages: [{ role: "system", content: "你是溫柔的客語四縣腔口說教練。回傳 JSON: score(1-100), toneTip, encouragement。用鼓勵語氣，不批評。" }, { role: "user", content: `練習句：${target}` }] }) }); if (response.ok) { const data = await response.json(); const result = JSON.parse(data.choices?.[0]?.message?.content ?? "{}"); return NextResponse.json({ mode: "ai", score: Math.min(100, Math.max(1, Number(result.score) || 88)), toneTip: result.toneTip || "尾音輕輕收住，放慢一點會更清楚。", encouragement: result.encouragement || "你願意開口練習，就已經很棒了！" }); } } catch { /* Use demo feedback when unavailable. */ } }
  return NextResponse.json({ mode: "mock", score: 88, toneTip: "「遽遽」的尾音輕輕收住，放慢一點點會更清楚。", encouragement: "你的節奏很自然！每天開口一點點，客語就會愈來愈熟。" });
}
