# Week 6 Mini Project: Expense Tracker - Notes

## What I Built
I built an expense tracker script (`week06-expense-tracker.js`) designed to manage personal student expenses in Accra. It stores expenses as an array of objects (`description`, `amount`, `category`, `date`), and includes custom functions to:
- Dynamically add new expenses (`addExpense`).
- Format entries cleanly with local cedi currency (`₵`) (`formatExpense`).
- Calculate total spending using a standard loop (`calculateTotal`).
- Group and sum spending by category (`calculateCategoryTotal`).
- Find the single most expensive item (`findMostExpensive`).
- Check total spending against a set budget and output warning alerts.

## What Got Me Stuck
- Setting up the category totals object accumulator using a standard `for...of` loop and checking for `undefined` keys required careful logical flow to ensure buckets were properly initialized before adding amounts.
- Ensuring all logic adhered strictly to fundamentals (basic loops, conditions, and standard objects) without advanced shortcut methods.

## Whether I Used AI
Yes, I used AI collaboratively as a coding tutor to brainstorm loop structures, debug syntax typos, and break down logic step-by-step.