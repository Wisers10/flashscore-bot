// =========================
// 🧠 utils.js
// =========================
function formatGames(games) {
  if (games.length === 0) return "Sem jogos hoje.";

  return games.map(g => {
    const date = new Date(g.fixture.date).toLocaleTimeString("pt-PT", {
      hour: "2-digit",
      minute: "2-digit"
    });

    return `⚽ ${g.teams.home.name} vs ${g.teams.away.name} - ${date}`;
  }).join("\n");
}

function getToday() {
  return new Date().toISOString().split("T")[0];
}

module.exports = { formatGames, getToday };