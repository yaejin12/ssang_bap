"use client";

import { useState } from "react";
import Modal from ".";
import DayPicker from "@/components/DayPicker";
import Button from "../Button";
import FilterChip from "../FilterChips/FilterChip";

const TIME_OPTIONS = Array.from({ length: 15 }, (_, i) => {
  const hour = i + 9;
  if (hour < 12) return `오전 ${hour}시`;
  if (hour === 12) return `오후 12시`;
  return `오후 ${hour - 12}시`;
});
const PEOPLE_OPTIONS = Array.from({ length: 8 }, (_, i) => `${i + 1}명`);

interface DateFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
}

function DateFilterModal({
  isOpen,
  onClose,
  selectedDate,
  onDateSelect,
}: DateFilterModalProps) {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPeople, setSelectedPeople] = useState<string | null>(null);

  const handleSelect = (date: Date | undefined) => {
    onDateSelect(date);
    if (date) onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col gap-8">
        <DayPicker selected={selectedDate} onSelect={handleSelect} />
        <div>
          <div className="text-sub-title">시간</div>
          <ul className="flex gap-2 mt-2 overflow-x-auto scrollbar-hide">
            {TIME_OPTIONS.map((time) => (
              <FilterChip
                key={time}
                label={time}
                shape="square"
                isActive={selectedTime === time}
                onClick={() => setSelectedTime(time)}
              />
            ))}
          </ul>
        </div>

        <div>
          <div className="text-sub-title">인원</div>
          <ul className="flex gap-2 mt-2 overflow-x-auto scrollbar-hide">
            {PEOPLE_OPTIONS.map((people) => (
              <FilterChip
                key={people}
                label={people}
                shape="square"
                isActive={selectedPeople === people}
                onClick={() => setSelectedPeople(people)}
              />
            ))}
          </ul>
        </div>
        <div className="flex gap-1.5">
          <Button label="초기화" variant="neutral" className="w-45" size="md" />
          <Button label="적용하기" size="md" />
        </div>
      </div>
    </Modal>
  );
}

export default DateFilterModal;
