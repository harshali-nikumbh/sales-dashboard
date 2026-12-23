"use client";

import { useEffect, useState } from "react";

import Card from "@/components/atoms/Card";
import YearSelector from "@/components/molecules/YearSelector";
import ChartTypeSwitcher from "@/components/molecules/ChartTypeSwitcher";
import ThresholdFilter from "@/components/molecules/ThresholdFilter";
import SalesChart from "@/components/organisms/SalesChart";

import { YearlySales, ChartType } from "@/types/sales";
import { formatCurrency } from "@/lib/sales";

export default function DashboardTemplate() {
  const [salesData, setSalesData] = useState<YearlySales[]>([]);
  const [selectedYear, setSelectedYear] = useState(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSales() {
      try {
        const response = await fetch("/api/sales");

        if (!response.ok) {
          throw new Error("Unable to fetch sales data");
        }

        const data: YearlySales[] = await response.json();
        setSalesData(data);
      } catch {
        setError("Failed to load sales data. Please refresh.");
      } finally {
        setLoading(false);
      }
    }

    fetchSales();
  }, []);

  if (loading) {
    return <div className="p-10">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-600">{error}</div>;
  }

  const currentYear = salesData.find(
    (item) => item.year === selectedYear
  );

  const filteredData = (currentYear?.monthlySales ?? []).filter(
    (item) => item.sales >= threshold
  );

  const totalSales = filteredData.reduce(
    (sum, item) => sum + item.sales,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 p-5 md:p-10">
      <div className="mx-auto max-w-7xl space-y-8">

        <header>
          <p className="text-sm font-medium text-blue-600">
            ANALYTICS OVERVIEW
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Sales Dashboard
          </h1>
          <p className="mt-2 text-slate-500">
            Monitor and analyze your annual sales performance.
          </p>
        </header>

        <section className="grid gap-5 md:grid-cols-3">
          <Card title="Selected Year">
            <p className="text-3xl font-bold text-slate-900">
              {selectedYear}
            </p>
          </Card>

          <Card title="Total Sales">
            <p className="text-3xl font-bold text-blue-600">
              {formatCurrency(totalSales)}
            </p>
          </Card>

          <Card title="Months Displayed">
            <p className="text-3xl font-bold text-slate-900">
              {filteredData.length}/12
            </p>
          </Card>
        </section>

        <Card title="Select Year">
          <YearSelector
            selectedYear={selectedYear}
            onChange={setSelectedYear}
          />
        </Card>

        <Card title="Sales Filters">
          <ThresholdFilter
            threshold={threshold}
            onChange={setThreshold}
          />
          <p className="mt-2 text-xs text-slate-500">
            Only months with sales greater than or equal to
            your threshold are displayed.
          </p>
        </Card>

        <Card title={`Sales Performance - ${selectedYear}`}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              Monthly sales distribution
            </p>

            <ChartTypeSwitcher
              chartType={chartType}
              onChange={setChartType}
            />
          </div>

          {filteredData.length > 0 ? (
            <SalesChart
              data={filteredData}
              type={chartType}
            />
          ) : (
            <p className="py-20 text-center text-slate-500">
              No sales found for this threshold.
            </p>
          )}
        </Card>

        <footer className="py-4 text-center text-sm text-slate-400">
          Sales Analytics Dashboard · Built with Next.js 15
        </footer>

      </div>
    </main>
  );
}