export interface MonthlySale {
  month: string;
  sales: number;
}

export interface YearlySales {
  year: number;
  monthlySales: MonthlySale[];
}

export type ChartType = "bar" | "line" | "pie";