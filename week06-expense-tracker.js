//expense tracker
let expenses = [
  { description: "Uber to campus", amount: 40.00, category: "Transport", date: "10-11-2026" },
  { description: "Gob3 at the cafetaria", amount: 20.00, category: "Food", date: "11-11-2026" }
];

function addExpense(expenses, expense){
  return [...expenses, expense];
}

function formatExpense(expense){
  return `${expense.date} | ${expense.category}: ${expense.description} - ₵${expense.amount.toFixed(2)}`;
}

function calculateTotal(expenses){
  let total = 0;
  for (let item of expenses){
    total += item.amount;
  }
  return total;
}

function calculateCategoryTotal(expenses){
  let totals = {};
  for (let item of expenses){
    if (totals[item.category] === undefined){
      totals[item.category] = 0;
    }
    totals[item.category] += item.amount;
  }
  return totals;
}

function findMostExpensive(expenses){
  if (expenses.length === 0){
    return null;
  }
  let highest = expenses[0];
  for (let item of expenses){
    if (item.amount > highest.amount){
      highest = item;
    }
  }
  return highest;
}

let newExpense = { description: "Print handouts", amount: 15.00, category: "School", date: "12-11-2026" };
expenses = addExpense(expenses, newExpense);

console.log("=== MY EXPENSE TRACKER ===");
for (let item of expenses){
  console.log(formatExpense(item));
}

let total = calculateTotal(expenses);
console.log(`\nTotal Spending: ₵${total.toFixed(2)}`);

console.log("\nSpending by Category:");
let categories = calculateCategoryTotal(expenses);
for (let cat in categories){
  console.log(`- ${cat}: ₵${categories[cat].toFixed(2)}`);
}

let mostExpensive = findMostExpensive(expenses);
console.log(`\nMost Expensive Item: ${mostExpensive.description} (₵${mostExpensive.amount.toFixed(2)})`);

let budget = 100.00;
if (total > budget){
  console.log("\n⚠️ WARNING: You have exceeded your budget!");
} else {
  console.log("\n✅ You are safely within your budget.");
}