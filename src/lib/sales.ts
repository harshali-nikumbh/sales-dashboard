import { YearlySales } from "@/types/sales";

export function getYearlySales(
  data: YearlySales[],
  year: number
) {
  return data.find((item) => item.year === year);
}

export function getTotalSales(data: YearlySales[]) {
  return data.reduce(
    (total, item) =>
      total +
      item.monthlySales.reduce(
        (sum, month) => sum + month.sales,
        0
      ),
    0
  );
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}