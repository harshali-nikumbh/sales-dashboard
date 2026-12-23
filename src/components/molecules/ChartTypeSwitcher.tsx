"use client";

import Button from "@/components/atoms/Button";
import { ChartType } from "@/types/sales";

interface Props {
  chartType: ChartType;
  onChange: (type: ChartType) => void;
}

export default function ChartTypeSwitcher({
  chartType,
  onChange,
}: Props) {
  const types: ChartType[] = ["bar", "line", "pie"];

  return (
    <div className="flex flex-wrap gap-2">
      {types.map((type) => (
        <Button
          key={type}
          active={chartType === type}
          onClick={() => onChange(type)}
        >
          {type.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}