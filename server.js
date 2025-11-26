const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, "data", "financials.json");

function loadData() {
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
}

app.get("/api/companies", (req, res) => {
  const data = loadData();
  res.json(Object.keys(data));
});

app.get("/api/financials/:company", (req, res) => {
  const data = loadData();
  const company = req.params.company;

  if (!data[company]) {
    return res.status(404).json({ error: "Company not found" });
  }

  res.json(data[company]);
});

app.get("/api/summary/:company", (req, res) => {
  const data = loadData();
  const company = req.params.company;

  if (!data[company]) {
    return res.status(404).json({ error: "Company not found" });
  }

  const dataset = data[company];
  const last = dataset[dataset.length - 1];

  const freeCashFlow = last.operatingCashFlow - (last.capex || 0);
  const quickRatio =
    (last.currentAssets - (last.inventory || 0)) /
    (last.currentLiabilities || 1);
  const debtToCapital =
    (last.totalDebt || 0) /
    ((last.totalDebt || 0) + (last.shareholdersEquity || 1));

  res.json({
    revenue: last.revenue,
    netProfit: last.netProfit,
    freeCashFlow,
    quickRatio: Number(quickRatio.toFixed(2)),
    debtToCapital: Number(debtToCapital.toFixed(2)),
  });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
