import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface TimeSlotPickerProps {
  selectedTime: string;
  onTimeSelect: (time: string) => void;
}

export default function TimeSlotPicker({
  selectedTime,
  onTimeSelect,
}: TimeSlotPickerProps) {
  const [isAsap, setIsAsap] = useState(selectedTime === "asap");

  const generateTimeSlots = () => {
    const slots: string[] = [];
    const now = new Date();
    const startHour = 9;
    const endHour = 22;

    for (let hour = startHour; hour <= endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
        slots.push(timeString);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  return (
    <div className="space-y-4" data-testid="time-picker">
      <div>
        <h3 className="font-semibold mb-3">Время самовывоза</h3>

        <Button
          variant={isAsap ? "default" : "outline"}
          className="w-full justify-start h-auto py-3"
          onClick={() => {
            setIsAsap(true);
            onTimeSelect("asap");
          }}
          data-testid="button-asap"
        >
          <Clock className="w-5 h-5 mr-3" />
          <div className="text-left">
            <div className="font-medium">Как можно скорее</div>
            <div className="text-sm text-muted-foreground">15–25 минут</div>
          </div>
        </Button>
      </div>

      <div>
        <h4 className="font-medium mb-3 text-sm text-muted-foreground">
          Или выберите время
        </h4>
        <div className="grid grid-cols-4 gap-2 max-h-[200px] overflow-y-auto">
          {timeSlots.map((time) => (
            <Button
              key={time}
              variant={selectedTime === time && !isAsap ? "default" : "outline"}
              className="h-9"
              onClick={() => {
                setIsAsap(false);
                onTimeSelect(time);
              }}
              data-testid={`button-time-${time}`}
            >
              {time}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
