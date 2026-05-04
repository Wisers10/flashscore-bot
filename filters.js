// =========================
// 🎯 filters.js
// =========================
const config = require("./config.json");

function filterGames(games) {
  return games.filter(game => {
    const leagueMatch = config.leagues.includes(game.league.id);

    const teamMatch =
      config.teams.includes(game.teams.home.name) ||
      config.teams.includes(game.teams.away.name);

    return leagueMatch && teamMatch;
  });
}

module.exports = { filterGames };