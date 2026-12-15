export class ExpenseTracker {
  constructor() {
    this.transactions = [];
  }

  addTransaction(transaction) {
    if (!transaction || !transaction.type || !transaction.category) {
      throw new Error('Type and category are required');
    }
    if (!['income', 'expense'].includes(transaction.type)) {
      throw new Error('Type must be income or expense');
    }
    if (!Number.isSafeInteger(transaction.amount) || transaction.amount <= 0) {
      throw new Error('Amount must be a positive safe integer');
    }
    this.transactions.push({
      type: transaction.type,
      category: transaction.category,
      amount: transaction.amount,
      note: transaction.note ?? '',
    });
  }

  removeTransaction(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.transactions.length) {
      return false;
    }
    this.transactions.splice(index, 1);
    return true;
  }

  listTransactions(type) {
    if (type === undefined) return [...this.transactions];
    if (!['income', 'expense'].includes(type)) {
      throw new Error('Type must be income or expense');
    }
    return this.transactions.filter((transaction) => transaction.type === type);
  }

  totalIncome() {
    return this.listTransactions('income').reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );
  }

  totalExpense() {
    return this.listTransactions('expense').reduce(
      (total, transaction) => total + transaction.amount,
      0,
    );
  }

  balance() {
    return this.totalIncome() - this.totalExpense();
  }

  summaryByCategory(type = 'expense') {
    const summary = {};
    for (const transaction of this.listTransactions(type)) {
      summary[transaction.category] =
        (summary[transaction.category] ?? 0) + transaction.amount;
    }
    return summary;
  }
}
