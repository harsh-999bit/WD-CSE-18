/**
 * 06 - ES6 Modules: Named Exports
 */

export const formatCurrency = (amount, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);

export const calculateTotal = (items = []) =>
  items.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
