"use client";

import Button from "@/components/atoms/Button";

interface Props {
  selectedYear: number;
  onChange: (year: number) => void;
}

export default function YearSelector({
  selectedYear,
  onChange,
}: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {[2022, 2023, 2024].map((year) => (
        <Button
          key={year}
          active={selectedYear === year}
          onClick={() => onChange(year)}
        >
          {year}
        </Button>
      ))}
    </div>
  );
}