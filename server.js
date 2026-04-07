const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// ────────────────────────────────────────────────
// THE BIO-DIGITAL ALCHEMIST — KNOWLEDGE ENGINE
// ────────────────────────────────────────────────

const foodDB = {
  "pizza": {
    name: "Pepperoni Pizza",
    score: 35,
    energy: "285 kcal",
    protein: "12g",
    fats: "10g",
    carbs: "36g",
    status: "High Impact",
    color: "#EF4444",
    tip: "Contains high saturated fats and refined flour. High glycemic impact may cause energy crashes.",
    alternatives: [
      { name: "Cauliflower Crust Pizza", kcal: 180, protein: "14g", score: 82 },
      { name: "Whole Wheat Veggie Pizza", kcal: 210, protein: "11g", score: 74 }
    ]
  },
  "burger": {
    name: "Classic Cheese Burger",
    score: 42,
    energy: "550 kcal",
    protein: "25g",
    fats: "28g",
    carbs: "45g",
    status: "Moderate Impact",
    color: "#F59E0B",
    tip: "Processed meat and white bun contribute to high sodium and simple carb intake.",
    alternatives: [
      { name: "Turkey Burger (No Bun)", kcal: 280, protein: "28g", score: 88 },
      { name: "Black Bean Quinoa Burger", kcal: 310, protein: "18g", score: 85 }
    ]
  },
  "salad": {
    name: "Mediterranean Salad",
    score: 94,
    energy: "320 kcal",
    protein: "8g",
    fats: "24g",
    carbs: "12g",
    status: "Performance Grade",
    color: "#22C55E",
    tip: "Rich in fiber and healthy fats. Excellent for sustained metabolic stability.",
    alternatives: [
      { name: "Kale & Lemon Bowl", kcal: 280, protein: "10g", score: 96 },
      { name: "Quinoa Power Mix", kcal: 340, protein: "12g", score: 92 }
    ]
  },
  "coke": {
    name: "Regular Cola",
    score: 12,
    energy: "140 kcal",
    protein: "0g",
    fats: "0g",
    carbs: "39g",
    status: "Critical Impact",
    color: "#7F1D1D",
    tip: "High refined liquid sugar. Causes rapid insulin spikes and metabolic strain.",
    alternatives: [
      { name: "Sparkling Lemon Water", kcal: 0, protein: "0g", score: 100 },
      { name: "Low-Sugar Kombucha", kcal: 35, protein: "1g", score: 88 }
    ]
  },
  "oats": {
    name: "Steel Cut Oats",
    score: 92,
    energy: "150 kcal",
    protein: "6g",
    fats: "3g",
    carbs: "27g",
    status: "Superfood",
    color: "#22C55E",
    tip: "Excellent source of beta-glucan fiber. Sustained energy release for focus.",
    alternatives: [
      { name: "Chia Seed Pudding", kcal: 180, protein: "8g", score: 95 },
      { name: "Quinoa Porridge", kcal: 165, protein: "7g", score: 91 }
    ]
  },
  "eggs": {
    name: "Boiled Eggs",
    score: 88,
    energy: "155 kcal",
    protein: "13g",
    fats: "11g",
    carbs: "1g",
    status: "High Protein",
    color: "#22C55E",
    tip: "Complete protein source. Rich in choline for cognitive health.",
    alternatives: [
      { name: "Egg White Omelette", kcal: 90, protein: "15g", score: 92 },
      { name: "Tofu Scramble", kcal: 120, protein: "10g", score: 86 }
    ]
  }
};

const fallback = {
  name: "Unknown Item",
  score: 50,
  energy: "--- kcal",
  protein: "---",
  fats: "---",
  carbs: "---",
  status: "Scanning...",
  color: "#6B7280",
  tip: "New item detected. Initial bio-scan results are moderate. Verification recommended.",
  alternatives: [
    { name: "Steamed Vegetables", kcal: 65, protein: "4g", score: 98 },
    { name: "Grilled Chicken", kcal: 165, protein: "31g", score: 94 }
  ]
};

// ────────────────────────────────────────────────
// API ENDPOINTS
// ────────────────────────────────────────────────

app.get('/analyze', (req, res) => {
  const { food } = req.query;
  
  if (!food || typeof food !== 'string' || food.trim().length === 0) {
    return res.status(400).json({ error: "Input required" });
  }

  const query = food.toLowerCase().trim();
  let result = foodDB[query];

  if (!result) {
    for (const key in foodDB) {
      if (query.includes(key)) {
        result = foodDB[key];
        break;
      }
    }
  }

  if (!result) {
    result = { ...fallback, name: food.charAt(0).toUpperCase() + food.slice(1) };
  }

  // Artificial delay for UI animation feel
  setTimeout(() => res.json({ success: true, data: result }), 500);
});


// Health check for Cloud Run
app.get('/health', (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`🥗 NutriGuide AI running → http://localhost:${PORT}`);
});
