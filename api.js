// =========================
// 🌐 api.js
// =========================
const axios = require("axios");
require("dotenv").config();

async function getGames(date) {
  const response = await axios.get(
    `https://v3.football.api-sports.io/fixtures?date=${date}`,
    {
      headers: {
        "x-apisports-key": process.env.API_KEY
      }
    }
  );

  return response.data.response;
}

module.exports = { getGames };
