"use client";
import { OrderDate } from "@/lib/const";
import { monthNames } from "@/lib/constants";
import { getDaysOfMonth } from "@/lib/function";
import { Button } from "./button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";

export const Avaibility = ({ orderDate }: { orderDate: OrderDate[] }) => {
  const today = getDaysOfMonth();
  const [currentDate, setCurrentDate] = useState(getDaysOfMonth());
  const { year, month } = currentDate;

  const monthOrders = useMemo(() => {
    return orderDate.filter(
      //   (o) => o.year === year && o.month === month
      (o) => o.month === month
    )[0];
  }, [orderDate, year, month]);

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
    <div>
      <h1 className="text-center text-4xl md:text-5xl text-white mt-10 mb-16">
        Avaibility
      </h1>
      <div className=" border border-border/20 bg-gradient-to-b from-foreground to-foreground-secondary">
        <div className="flex px-6 md:px-12 pt-4 justify-between items-center gap-4">
          <Button size={4} onClick={() => updateDate(false)}>
            <ArrowLeft />
          </Button>

          <p className="text-xl text-white font-semibold">
            {currentDate.year}, {monthName}
          </p>
          <Button size={4} onClick={() => updateDate()}>
            <ArrowRight />
          </Button>
        </div>
        <div className="grid grid-cols-7 gap-2 mb-6 px-6 md:px-12 py-7 ">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <p key={day} className="text-center font-bold text-primary py-2">
              {day}
            </p>
          ))}

          {currentDate.days.map((day) => {
            const isAvailable =
              currentDate.year > today.year ||
              (currentDate.year === today.year &&
                (currentDate.month > today.month ||
                  (currentDate.month === today.month && day >= today.today)));

            const isBooked = monthOrders?.days.includes(day);
            return (
              <button
                key={day}
                className={`
                        aspect-square flex items-center justify-center text-lg md:text-xl  transition-all
                        ${
                          isAvailable && !isBooked
                            ? "bg-primary/10 border border-border/20 font-medium text-white   cursor-pointer hover:bg-primary/60"
                            : "bg-muted/30 text-white/30"
                        }
                        
                        
                      `}
              >
                {day}
              </button>
            );
          })}
        </div>
        <div className="flex justify-center pb-12 gap-2.5">
          <div className="flex gap-2.5 items-center">
            <div className="bg-primary/10 border border-border-20 h-5 md:h-7.5 w-5 md:w-7.5 " />
            <p className="text-white  text-medium md:text-xl"> Available</p>
          </div>
          <div className="flex gap-2.5">
            <div className="bg-muted/30  h-5 md:h-7.5 w-5 md:w-7.5 " />
            <p className="text-white text-medium md:text-xl"> Booked</p>
          </div>
        </div>
      </div>
    </div>
  );
};
