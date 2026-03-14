export const MONTHS = ["Jan","Fév","Mar","Avr","Mai","Jun","Jul","Aoû","Sep","Oct","Nov","Déc"];

export const emptyMonthly = MONTHS.map((m) => ({
  name: m,
  sales: 0,
  orders: 0,
  visitors: 0,
}));

export const emptyWeekly = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map((d) => ({
  name: d,
  value: 0,
}));

export const emptyRadial = [
  { name: "Électronique", value: 0, fill: "#3B5BDB" },
  { name: "Mode",         value: 0, fill: "#10B981" },
  { name: "Mobilier",     value: 0, fill: "#F59E0B" },
  { name: "Jeux",         value: 0, fill: "#EF4444" },
];

export const emptyPie = [
  { name: "Aucune donnée", value: 1, fill: "#E5E7EB" },
];

export const emptyGrowth = MONTHS.map((m) => ({
  name: m,
  new: 0,
  returning: 0,
}));
