export default async (req) => {
  const now = new Date();
  const day = now.getDay(); // 0 = zondag, 1 = maandag, 3 = woensdag

  try {
    return new Response(JSON.stringify({
      ok: true,
      checkedAt: now.toISOString(),
      dayOfWeek: day,
      message: "Folder-sync endpoint staat klaar"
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
