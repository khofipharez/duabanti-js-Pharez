# Expense Tracker (Week 6 Mini Project)

A simple, command-line expense tracker built with JavaScript to help manage, format, categorize, and analyze daily expenses in Ghanaian Cedis (`₵`).

---

## What It Does
This tool takes a list of expense items and runs them through five core functions to organize and analyze your spending:

- **Stores Expenses:** Keeps records as an array of objects, with each item containing a `description`, `amount`, `category`, and `date`.
- **Adds New Entries (`addExpense`):** Safely adds a new expense object to the list and returns the updated array without mutating the original data.
- **Formats Output (`formatExpense`):** Displays each expense in a clean, readable single-line format with the `₵` symbol and two decimal places.
- **Calculates Grand Total (`calculateTotal`):** Loops through all expenses to compute the overall amount spent.
- **Categorizes Spending (`calculateCategoryTotal`):** Groups expenses by category (e.g., Transport, Food, School) and calculates the subtotal for each group.
- **Finds Highest Expense (`findMostExpensive`):** Scans the list to identify and return the single most expensive item, safely returning `null` if the list is empty.
- **Budget Alert:** Compares your grand total against a set monthly budget and prints a clear warning if you exceed your limit.

---

## How to Run It
You need **Node.js** installed on your computer to run this script.

1. Open your terminal or the integrated terminal in VS Code.
2. Make sure you are in the project folder where `week06-expense-tracker.js` is saved.
3. Run the following command:
   ```bash
   node week06-expense-tracker.js