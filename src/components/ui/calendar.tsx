"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react@0.487.0";
import { cn } from "./utils";
import { Button } from "./button";

export interface CalendarProps {
  mode?: "single" | "multiple" | "range";
  selected?: Date | Date[] | { from?: Date; to?: Date };
  onSelect?: (date: Date | Date[] | { from?: Date; to?: Date } | undefined) => void;
  disabled?: (date: Date) => boolean;
  className?: string;
}

function Calendar({ 
  mode = "single", 
  selected, 
  onSelect, 
  disabled,
  className,
  ...props 
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(() => {
    try {
      if (mode === "single" && selected instanceof Date && !isNaN(selected.getTime())) {
        return new Date(selected.getFullYear(), selected.getMonth(), 1);
      }
      return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    } catch (error) {
      return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    }
  });

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isDateSelected = (date: Date) => {
    try {
      if (mode === "single" && selected instanceof Date && !isNaN(selected.getTime())) {
        return date.toDateString() === selected.toDateString();
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  const isDateDisabled = (date: Date) => {
    try {
      return disabled ? disabled(date) : false;
    } catch (error) {
      return false;
    }
  };

  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return;
    
    if (mode === "single" && onSelect) {
      onSelect(date);
    }
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  
  // Create array of dates for the calendar grid
  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  
  // Add all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
  }

  return (
    <div className={cn("p-3", className)} {...props}>
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex justify-center pt-1 relative items-center w-full">
          <Button
            variant="outline"
            size="icon"
            className="absolute left-1 size-7 bg-transparent p-0 opacity-50 hover:opacity-100"
            onClick={() => navigateMonth("prev")}
          >
            <ChevronLeft className="size-4" />
          </Button>
          
          <div className="text-sm font-medium">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </div>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-1 size-7 bg-transparent p-0 opacity-50 hover:opacity-100"
            onClick={() => navigateMonth("next")}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>

        {/* Calendar Grid */}
        <div className="w-full border-collapse space-x-1">
          {/* Day headers */}
          <div className="flex">
            {dayNames.map(day => (
              <div
                key={day}
                className="text-muted-foreground rounded-md w-8 font-normal text-[0.8rem] text-center p-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Date grid */}
          <div className="grid grid-cols-7 gap-1 mt-2">
            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={index} className="size-8" />;
              }

              const isSelected = isDateSelected(date);
              const isDisabled = isDateDisabled(date);
              const isToday = date.toDateString() === new Date().toDateString();

              return (
                <Button
                  key={date.getTime()}
                  variant="ghost"
                  className={cn(
                    "size-8 p-0 font-normal",
                    isSelected && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                    isToday && !isSelected && "bg-accent text-accent-foreground",
                    isDisabled && "text-muted-foreground opacity-50 cursor-not-allowed",
                    !isDisabled && "hover:bg-accent hover:text-accent-foreground"
                  )}
                  onClick={() => handleDateClick(date)}
                  disabled={isDisabled}
                >
                  {date.getDate()}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export { Calendar };