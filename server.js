const express = require("express");
const a = express();

a.get("/", (q, r) => {
  r.json({ name: "Artem Shcheblinskyi", coding_since: 2020, lang: "Luau" });
});

a.get("/city", (q, r) => {
  r.json({ city: "Sulzbach-Rosenberg", country: "Germany" });
});

a.get("/game", (q, r) => {
  r.json({ game: "STAY ALIVE", platform: "Roblox" });
});

if (require.main === module) a.listen(3000);

module.exports = a;
