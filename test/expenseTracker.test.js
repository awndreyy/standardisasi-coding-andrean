import test from 'node:test';
import assert from 'node:assert/strict';
import { ExpenseTracker } from '../src/expenseTracker.js';

test('starts with no transactions', () => {
  assert.deepEqual(new ExpenseTracker().listTransactions(), []);
});

test('adds an income transaction', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'income', category: 'salary', amount: 5000000 });
  assert.equal(tracker.totalIncome(), 5000000);
});

test('adds an expense transaction', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'expense', category: 'food', amount: 25000 });
  assert.equal(tracker.totalExpense(), 25000);
});

test('calculates balance', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'income', category: 'salary', amount: 100000 });
  tracker.addTransaction({ type: 'expense', category: 'food', amount: 25000 });
  assert.equal(tracker.balance(), 75000);
});

test('lists all transactions', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'income', category: 'salary', amount: 100000 });
  assert.equal(tracker.listTransactions().length, 1);
});

test('filters income transactions', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'income', category: 'salary', amount: 100000 });
  tracker.addTransaction({ type: 'expense', category: 'food', amount: 25000 });
  assert.equal(tracker.listTransactions('income').length, 1);
});

test('filters expense transactions', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'income', category: 'salary', amount: 100000 });
  tracker.addTransaction({ type: 'expense', category: 'food', amount: 25000 });
  assert.equal(tracker.listTransactions('expense').length, 1);
});

test('removes an existing transaction', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'expense', category: 'food', amount: 25000 });
  assert.equal(tracker.removeTransaction(0), true);
  assert.equal(tracker.totalExpense(), 0);
});

test('returns false for missing transaction', () => {
  assert.equal(new ExpenseTracker().removeTransaction(0), false);
});

test('groups expenses by category', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({ type: 'expense', category: 'food', amount: 25000 });
  tracker.addTransaction({ type: 'expense', category: 'food', amount: 15000 });
  assert.deepEqual(tracker.summaryByCategory(), { food: 40000 });
});

test('preserves optional note', () => {
  const tracker = new ExpenseTracker();
  tracker.addTransaction({
    type: 'income',
    category: 'bonus',
    amount: 1000,
    note: 'May',
  });
  assert.equal(tracker.listTransactions()[0].note, 'May');
});

test('rejects missing type', () => {
  assert.throws(() =>
    new ExpenseTracker().addTransaction({ category: 'food', amount: 1 }),
  );
});

test('rejects invalid type', () => {
  assert.throws(() =>
    new ExpenseTracker().addTransaction({ type: 'saving', category: 'x', amount: 1 }),
  );
});

test('rejects zero amount', () => {
  assert.throws(() =>
    new ExpenseTracker().addTransaction({ type: 'expense', category: 'x', amount: 0 }),
  );
});

test('rejects fractional amount', () => {
  assert.throws(() =>
    new ExpenseTracker().addTransaction({
      type: 'expense',
      category: 'x',
      amount: 1.5,
    }),
  );
});

test('rejects invalid filter type', () => {
  assert.throws(() => new ExpenseTracker().listTransactions('saving'));
});

test('returns empty summary for income without transactions', () => {
  assert.deepEqual(new ExpenseTracker().summaryByCategory('income'), {});
});
