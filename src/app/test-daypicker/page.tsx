"use client";
import { useState } from "react";
import DayPicker from "@/components/DayPicker";

export default function TestDayPicker() {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <div className="p-4">
      <DayPicker selected={date} onSelect={setDate} />
    </div>
  );
}
