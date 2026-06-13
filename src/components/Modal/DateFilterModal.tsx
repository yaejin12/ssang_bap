"use client";

import { useState } from "react";
import Modal from ".";
import DayPicker from "@/components/DayPicker";
import Button from "../Button";
import OptionChip from "../OptionChip";

import { TIME_OPTIONS, PEOPLE_OPTIONS } from "@/constants";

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
  const [selectedPeople, setSelectedPeople] = useState<number | null>(null);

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
          <ul
            role="radiogroup"
            className="flex gap-1 mt-2 overflow-x-auto scrollbar-hide"
          >
            {TIME_OPTIONS.map((time) => (
              <OptionChip
                key={time}
                name="time"
                value={time}
                label={time}
                shape="square"
                className="font-roboto"
                checked={selectedTime === time}
                onChange={() => setSelectedTime(time)}
              />
            ))}
          </ul>
        </div>
        <div>
          <div className="text-sub-title">인원</div>
          <ul
            role="radiogroup"
            className="flex gap-1 mt-2 overflow-x-auto scrollbar-hide"
          >
            {PEOPLE_OPTIONS.map((people) => (
              <OptionChip
                key={people}
                name="headcount"
                value={people}
                label={`${people}명`}
                shape="square"
                className="font-roboto px-3.5"
                checked={selectedPeople === people}
                onChange={() => setSelectedPeople(people)}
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
