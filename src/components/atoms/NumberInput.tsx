"use client";

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
}

export default function NumberInput({
  value,
  onChange,
}: NumberInputProps) {
  return (
    <input
      type="number"
      min="0"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      placeholder="Enter sales threshold"
      className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
    />
  );
}