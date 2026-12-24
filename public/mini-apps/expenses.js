const KEY = "mini_expenses";

export const INCOME = "Income";
export const CATEGORIES = ["Food", "Travel", "Bills", "Clothing", "Health", "Other", INCOME];

const isDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));

// Gives the entry to save, or a message and the field it belongs to. Money is kept in whole paise.
export const checkEntry = ({ name = "", amount = "", category, date = "" }) => {
  const text = amount.trim().replace(/,/g, "");
  if (!name.trim()) return { error: "Write what it was for.", field: "name" };
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(text) || Number(text) === 0) return { error: "Write an amount above zero, such as 120 or 99.50.", field: "amount" };
  if (!CATEGORIES.includes(category)) return { error: "Choose a type.", field: "category" };
  if (!isDate(date)) return { error: "Choose a date.", field: "date" };
  const [whole, part = ""] = text.split(".");
  return { entry: { name: name.trim(), paise: Number(whole) * 100 + Number(part.padEnd(2, "0")), category, date } };
};

export const totals = (entries) => {
  let income = 0;
  const spending = new Map();
  for (const { category, paise } of entries) {
    if (category === INCOME) income += paise;
    else spending.set(category, (spending.get(category) ?? 0) + paise);
  }
  const byCategory = [...spending].sort((a, b) => b[1] - a[1]); // highest first
  return { income, spent: byCategory.reduce((sum, [, paise]) => sum + paise, 0), byCategory };
};

// Entries that cannot be read are left out
export const readEntries = (store) => {
  try {
    const saved = JSON.parse(store.getItem(KEY) ?? "[]");
    return saved.filter((one) => typeof one?.name === "string" && Number.isInteger(one.paise) && one.paise > 0 && CATEGORIES.includes(one.category) && isDate(one.date));
  } catch {
    return [];
  }
};

export const writeEntries = (store, entries) => store.setItem(KEY, JSON.stringify(entries));
