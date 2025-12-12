export type Category =
  | "Food"
  | "Transport"
  | "Housing"
  | "Entertainment"
  | "Other";

export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: Category;
  createdAt: string;
};
