export default async (req) => {
  const url = "https://raw.githubusercontent.com/supermarkt/checkjebon/main/data/supermarkets.json";
  try {
    const res = await fetch(url);
    if (!res.ok) {
      return new Response(JSON.stringify({ error: "Kan prijsdata niet ophalen" }), {
        status: 502,
        headers: { "Content-Type": "application/json" }
      });
    }
    const data = await res.json();
    return new Response(JSON.stringify({
      ok: true,
      updatedAt: new Date().toISOString(),
      supermarkets: data.length
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
