"use client";

import NumberInput from "@/components/atoms/NumberInput";

interface Props {
  threshold: number;
  onChange: (value: number) => void;
}

export default function ThresholdFilter({
  threshold,
  onChange,
}: Props) {
  return (
    <div className="w-full max-w-xs">
      <label className="mb-2 block text-sm font-medium text-slate-700">
        Minimum monthly sales (₹)
      </label>
      <NumberInput value={threshold} onChange={onChange} />
    </div>
  );
}