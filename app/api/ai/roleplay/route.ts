import { NextResponse } from "next/server";
export const runtime = "nodejs";
const mock = { reply: "還好啦，逐日有食飽睡好，毋使掛心。", pinyin: "hanˇ hoˋ laˇ, tagˋ ngidˋ iuˊ siidˋ bauˋ soiˋ hoˋ, mˇ siiˋ guaˋ simˊ.", meaning: "還好啦，每天有吃飽睡好，不用掛心。", tip: "用「毋使掛心」回應關心，聽起來親切又自然。" };
export async function POST(request: Request) {
 const body = await request.json().catch(() => ({})); const key = process.env.OPENAI_API_KEY;
 if (key) { try { const response = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.8, response_format: { type: "json_object" }, messages: [{ role: "system", content: "你扮演親切客家長輩，用客語四縣腔自然回覆。回傳繁體中文 JSON，欄位 reply(客語漢字), pinyin, meaning(中文), tip(溫柔提示)。" }, { role: "user", content: `情境：${String(body.scene ?? "問候媽媽")}。對方說：${String(body.userText ?? "最近工作還順利無？")}` }] }) }); if (response.ok) { const data = await response.json(); const result = JSON.parse(data.choices?.[0]?.message?.content ?? "{}"); return NextResponse.json({ mode: "ai", ...mock, ...result }); } } catch { /* Use demo reply when unavailable. */ } }
 return NextResponse.json({ mode: "mock", ...mock });
}
