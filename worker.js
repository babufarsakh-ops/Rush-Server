export default {
  async fetch(request, env) {
    export default {
  async fetch(request, env) {
    // Your code goes here
  }
};
Amr Alshurman✅
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return new Response("Rush-Server AI is running!", {
        headers: cors
      });
    }

    try {
      const { prompt } = await request.json();

      if (!prompt) {
        return Response.json(
          { error: "Please describe a game." },
          { headers: cors }
        );
      }

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Recommend games matching this request: ${prompt}.
Return up to 5 results as JSON with title, description, and url.
Only provide links you have confidence are legitimate.
If unsure of a playable link, provide the official game website.`
              }]
            }]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return Response.json(
          { error: "Gemini request failed.", details: data },
          { status: response.status, headers: cors }
        );
      }

      return Response.json({
        result: data.candidates?.[0]?.content?.parts?.[0]?.text || "No results found."
      }, { headers: cors });

    } catch (error) {
      return Response.json(
        { error: error.message },
        { status: 500, headers: cors }
      );
    }
  }
};
  }
};
