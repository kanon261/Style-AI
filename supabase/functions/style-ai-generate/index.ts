import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { skinTone, vibe, style, concerns, imageBase64 } = await req.json();

    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");
    if (!geminiApiKey) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    const hasImage = !!imageBase64;

    const prompt = `あなたはプロの美容アドバイザーです。ユーザーの情報をもとに似合うスタイルを分析し、必ず以下のJSON形式のみで返答してください。余分なテキストは不要です：
{
  "type": "〇〇タイプ（例：スプリング・ガーリータイプ）",
  "characteristics": ["特徴1", "特徴2", "特徴3"],
  ${hasImage ? `"detectedFeatures": ["写真から読み取った特徴1", "写真から読み取った特徴2", "写真から読み取った特徴3"],` : ""}
  "makeupSuggestions": {
    "foundation": "おすすめファンデーション系統",
    "eyeshadow": "おすすめアイシャドウ系統",
    "lipstick": "おすすめリップ系統",
    "blush": "おすすめチーク系統"
  },
  "fashionColors": ["カラー1", "カラー2", "カラー3", "カラー4", "カラー5"],
  "fashionStyles": ["具体的なスタイル提案1", "具体的なスタイル提案2", "具体的なスタイル提案3"],
  "ngItems": ["NG例1（理由も簡潔に）", "NG例2（理由も簡潔に）", "NG例3（理由も簡潔に）"],
  "comment": "優しく可愛い口調で、初心者向けに励ましのコメント。${hasImage ? "写真の印象に触れながら" : ""}100文字程度。"
}

【ユーザー情報】
${!hasImage ? `肌のトーン: ${skinTone}` : ""}
なりたい雰囲気: ${vibe}
好きなファッション系統: ${style}
悩み: ${concerns || "特になし"}
${hasImage ? `
【写真から読み取ること】
- 肌のトーン・アンダートーン（イエベ/ブルベ）
- 目の形・大きさ・印象
- 顔の輪郭・全体の雰囲気
- 髪の色・質感（写っている場合）
写真の情報を優先し、より具体的・視覚的な分析をしてください。` : ""}`;

    type GeminiPart =
      | { text: string }
      | { inline_data: { mime_type: string; data: string } };

    const parts: GeminiPart[] = [];

    if (hasImage) {
      const base64Data = imageBase64.startsWith("data:")
        ? imageBase64.split(",")[1]
        : imageBase64;
      parts.push({
        inline_data: {
          mime_type: "image/jpeg",
          data: base64Data,
        },
      });
    }

    parts.push({ text: prompt });

    const model = "gemini-2.0-flash";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiApiKey}`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1500,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error("No content returned from Gemini API");
    }

    let result;
    try {
      result = JSON.parse(content);
    } catch {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Failed to parse AI response as JSON");
      }
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
