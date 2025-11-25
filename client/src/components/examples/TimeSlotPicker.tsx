import TimeSlotPicker from "../TimeSlotPicker";
import { useState } from "react";

export default function TimeSlotPickerExample() {
  const [selectedTime, setSelectedTime] = useState("asap");

  return (
    <div className="p-8 bg-background max-w-2xl">
      <TimeSlotPicker
        selectedTime={selectedTime}
        onTimeSelect={(time) => {
          setSelectedTime(time);
          console.log("Selected:", time);
        }}
      />
    </div>
  );
}
