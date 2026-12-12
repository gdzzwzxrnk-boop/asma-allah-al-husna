export async function onRequestPost(context) {
  const apiKey = context.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "Missing GEMINI_API_KEY in Cloudflare settings" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const { model, payload } = await context.request.json();
    const allowedModels = [
      "gemini-2.5-flash-preview-tts",
      "gemini-2.5-flash"
    ];

    if (!allowedModels.includes(model) || !payload) {
      return new Response(
        JSON.stringify({ error: "Invalid model or payload" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    const data = await upstream.text();
    return new Response(data, {
      status: upstream.status,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Proxy request failed" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}


Click the green Commit changes button.

Your GitHub repo should now look like this:

asma-allah-al-husna/
├── index.html
└── functions/
    └── api/
        └── gemini.js
