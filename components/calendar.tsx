"use client";
import { OrderDate } from "@/lib/const";
import {
  useFormContext,
  Controller,
  Control,
  FieldValues,
} from "react-hook-form";
import { Input } from "./input";
import { ArrowLeft, ArrowRight, Calendar as LCalendar } from "lucide-react";
import { Button } from "./button";
import { useMemo, useState } from "react";
import {
  compareYMD,
  getDaysOfMonth,
  isSelectedDate,
  parseYMD,
} from "@/lib/function";
import { monthNames } from "@/lib/constants";
export function Calendar({
  orderDates,
  control,
}: {
  control: Control<any, any, FieldValues>;
  orderDates: OrderDate[];
}) {
  const today = getDaysOfMonth();
  const [currentDate, setCurrentDate] = useState(getDaysOfMonth());
  const { year, month } = currentDate;

  const monthOrders = useMemo(() => {
    return orderDates.filter(
      //   (o) => o.year === year && o.month === month
      (o) => o.month === month
    )[0];
  }, [orderDates, year, month]);

  const monthName = monthNames[month as keyof typeof monthNames];
  const updateDate = (add = true) => {
    if (currentDate.month == 1 && !add) {
      setCurrentDate(getDaysOfMonth(new Date(currentDate.year - 1, 11)));
      return;
    }
    if (currentDate.month == 12 && add) {
      setCurrentDate(getDaysOfMonth(new Date(currentDate.year + 1, 0)));
      return;
    }
    setCurrentDate(
      getDaysOfMonth(
        new Date(
          currentDate.year,
          add ? currentDate.month : currentDate.month - 2
        )
      )
    );
  };

  return (
    <Controller
      name="range"
      control={control}
      defaultValue={{ startDate: null, endDate: null }}
      render={({ field: { value, onChange } }) => {
        const start = parseYMD(value?.startDate);
        const end = parseYMD(value?.endDate);

        const handleSelect = (day: number) => {
          const date = `${currentDate.year}-${String(
            currentDate.month
          ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

          if (!start || end) {
            onChange({ startDate: date, endDate: null });
            return;
          }

          if (day < start.day && currentDate.month === start.month) {
            onChange({ startDate: date, endDate: value.startDate });
          } else {
            onChange({ startDate: value.startDate, endDate: date });
          }
        };

        return (
          <div>
            <div className="flex px-6 md:px-12 pt-4 justify-between items-center gap-4">
              <Button
                size={4}
                onClick={(e) => {
                  e.preventDefault();
                  updateDate(false);
                }}
              >
                <ArrowLeft />
              </Button>

              <p className="text-xl font-semibold">
                {currentDate.year}, {monthName}
              </p>
              <Button
                size={4}
                onClick={(e) => {
                  e.preventDefault();
                  updateDate();
                }}
              >
                <ArrowRight />
              </Button>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-6 px-6 md:px-12 py-7">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <p
                  key={day}
                  className="text-center font-medium text-primary py-2"
                >
                  {day}
                </p>
              ))}

              {currentDate.days.map((day) => {
                const isAvailable =
                  currentDate.year > today.year ||
                  (currentDate.year === today.year &&
                    (currentDate.month > today.month ||
                      (currentDate.month === today.month &&
                        day >= today.today)));

                const isBooked = monthOrders?.days.includes(day);
                const isSelected = isSelectedDate(
                  currentDate.year,
                  currentDate.month,
                  day,
                  start?.year,
                  start?.month,
                  start?.day,
                  end?.year,
                  end?.month,
                  end?.day
                );

                return (
                  <button
                    type="button"
                    key={day}
                    onClick={() => handleSelect(day)}
                    className={`
                      aspect-square flex items-center justify-center text-xl  
                      transition-all
                      ${
                        isSelected
                          ? "bg-primary text-white"
                          : isAvailable && !isBooked
                          ? "border border-border/20 bg-white hover:border-border text-background"
                          : "bg-background/10 text-background/20"
                      }
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
export function DateRange({
  control,
  orderDates,
}: {
  control: Control<any, any, FieldValues>;
  orderDates: OrderDate[];
}) {
  const currentDate = getDaysOfMonth();
  const today = `${currentDate.year}-${String(currentDate.month).padStart(
    2,
    "0"
  )}-${String(currentDate.today).padStart(2, "0")}`;

  const isBookedDate = (dateStr: string) => {
    if (!dateStr) return false;
    const [y, m, d] = dateStr.split("-").map(Number);
    // const monthOrder = orderDates.find((o) => o.year === y && o.month === m);
    const monthOrder = orderDates.find((o) => o.month === m);
    return monthOrder?.days.includes(d) ?? false;
  };

  return (
    <Controller
      name="range"
      control={control}
      defaultValue={{ startDate: "", endDate: "" }}
      render={({ field: { value, onChange } }) => {
        const startDate = value.startDate || "";
        const endDate = value.endDate || "";

        const handleChange = (key: "startDate" | "endDate", val: string) => {
          onChange({ ...value, [key]: val });
        };

        return (
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              reg={false}
              type="date"
              label="Start date"
              variant="booking"
              Icon={LCalendar}
              min={today}
              value={startDate}
              onChange={(e) => handleChange("startDate", e.target.value)}
              disabled={isBookedDate(startDate)}
              className="flex-1 "
            />

            <Input
              type="date"
              label="End date"
              reg={false}
              Icon={LCalendar}
              min={startDate || today}
              variant="booking"
              value={endDate}
              onChange={(e) => handleChange("endDate", e.target.value)}
              disabled={isBookedDate(endDate)}
              className="flex-1"
            />
          </div>
        );
      }}
    />
  );
}
