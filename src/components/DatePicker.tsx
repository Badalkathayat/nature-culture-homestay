"use client";

import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  compareIsoDates,
  formatIsoToIndian,
  parseIsoDate,
  toIsoDate,
} from "@/lib/date-utils";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

interface DatePickerProps {
  id: string;
  name: string;
  value: string;
  minDate: string;
  todayDate: string;
  placeholder?: string;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  popoverAlign?: "left" | "right";
  onChange: (isoDate: string) => void;
}

export function DatePicker({
  id,
  name,
  value,
  minDate,
  todayDate,
  placeholder = "DD/MM/YYYY",
  required = false,
  invalid = false,
  describedBy,
  popoverAlign = "left",
  onChange,
}: DatePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const initialAnchor = useMemo(() => {
    return (
      parseIsoDate(value) ??
      parseIsoDate(minDate) ??
      parseIsoDate(todayDate) ?? {
        year: 2026,
        month: 12,
        day: 1,
      }
    );
  }, [value, minDate, todayDate]);

  const [viewYear, setViewYear] = useState(initialAnchor.year);
  const [viewMonth0, setViewMonth0] = useState(initialAnchor.month - 1);

  const minParts = useMemo(() => parseIsoDate(minDate), [minDate]);

  const baseYear = minParts?.year ?? initialAnchor.year;
  const yearOptions = useMemo(
    () => [baseYear, baseYear + 1, baseYear + 2, baseYear + 3],
    [baseYear],
  );

  // Keep viewed month in sync when opening or when minDate advances past current view
  const syncViewToBestDate = () => {
    const target =
      parseIsoDate(value) ?? parseIsoDate(minDate) ?? parseIsoDate(todayDate);
    if (target) {
      setViewYear(target.year);
      setViewMonth0(target.month - 1);
    }
  };

  const openCalendar = () => {
    if (!isOpen) {
      syncViewToBestDate();
      setIsOpen(true);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  // If minDate updates while view sits before minDate, shift forward cleanly
  useEffect(() => {
    if (!minParts) return;
    if (
      viewYear < minParts.year ||
      (viewYear === minParts.year && viewMonth0 < minParts.month - 1)
    ) {
      setViewYear(minParts.year);
      setViewMonth0(minParts.month - 1);
    }
  }, [minParts, viewYear, viewMonth0]);

  const isAtMinMonth = Boolean(
    minParts && viewYear <= minParts.year && viewMonth0 <= minParts.month - 1,
  );
  const maxYear = yearOptions[yearOptions.length - 1];
  const isAtMaxMonth = viewYear >= maxYear && viewMonth0 >= 11;

  const handlePrevMonth = () => {
    if (isAtMinMonth) return;
    if (viewMonth0 === 0) {
      setViewYear((y) => y - 1);
      setViewMonth0(11);
    } else {
      setViewMonth0((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (isAtMaxMonth) return;
    if (viewMonth0 === 11) {
      setViewYear((y) => y + 1);
      setViewMonth0(0);
    } else {
      setViewMonth0((m) => m + 1);
    }
  };

  const handleMonthSelect = (nextMonth0: number) => {
    if (minParts && viewYear === minParts.year && nextMonth0 < minParts.month - 1) {
      setViewMonth0(minParts.month - 1);
      return;
    }
    setViewMonth0(nextMonth0);
  };

  const handleYearSelect = (nextYear: number) => {
    setViewYear(nextYear);
    if (minParts && nextYear === minParts.year && viewMonth0 < minParts.month - 1) {
      setViewMonth0(minParts.month - 1);
    }
  };

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(viewYear, viewMonth0, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth0 + 1, 0).getDate();
    const cells: (number | null)[] = [];

    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(d);
    }
    return cells;
  }, [viewYear, viewMonth0]);

  const displayValue = formatIsoToIndian(value);
  const alignClasses =
    popoverAlign === "right" ? "left-0 sm:left-auto sm:right-0" : "left-0";

  return (
    <div ref={containerRef} className="relative">
      <div className="relative flex items-center">
        <Calendar
          aria-hidden="true"
          className="w-[18px] h-[18px] text-on-surface-muted absolute left-3 pointer-events-none"
        />
        <input
          id={id}
          name={name}
          type="text"
          readOnly
          required={required}
          value={displayValue}
          data-iso-value={value}
          placeholder={placeholder}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          aria-haspopup="dialog"
          onFocus={openCalendar}
          onClick={openCalendar}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
              e.preventDefault();
              openCalendar();
            }
          }}
          className="w-full rounded border border-outline-variant bg-surface pl-10 pr-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
        />
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={`Choose ${id === "checkin-date" ? "check-in" : "check-out"} date`}
          className={`absolute ${alignClasses} top-[calc(100%+6px)] z-50 w-full sm:w-[310px] rounded-md border border-outline-variant bg-surface-low p-3.5 shadow-[0_18px_40px_-12px_rgba(24,61,50,0.24)]`}
        >
          {/* Header Controls: Prev / Month + Year Selects / Next */}
          <div className="flex items-center justify-between gap-1.5 pb-2.5 mb-2.5 border-b border-outline-variant/70">
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={isAtMinMonth}
              aria-label="Previous month"
              className="w-8 h-8 inline-flex items-center justify-center rounded border border-outline-variant bg-surface text-primary hover:bg-primary hover:text-on-primary disabled:opacity-35 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1.5 min-w-0">
              <select
                aria-label="Select month"
                value={viewMonth0}
                onChange={(e) => handleMonthSelect(Number(e.target.value))}
                className="rounded border border-outline-variant bg-surface px-2 py-1 font-label text-label-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
              >
                {MONTH_NAMES.map((label, idx) => {
                  const disabledMonth = Boolean(
                    minParts && viewYear === minParts.year && idx < minParts.month - 1,
                  );
                  return (
                    <option key={label} value={idx} disabled={disabledMonth}>
                      {label}
                    </option>
                  );
                })}
              </select>

              <select
                aria-label="Select year"
                value={viewYear}
                onChange={(e) => handleYearSelect(Number(e.target.value))}
                className="rounded border border-outline-variant bg-surface px-2 py-1 font-mono text-xs text-on-surface focus:border-primary focus:outline-none cursor-pointer"
              >
                {yearOptions.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              disabled={isAtMaxMonth}
              aria-label="Next month"
              className="w-8 h-8 inline-flex items-center justify-center rounded border border-outline-variant bg-surface text-primary hover:bg-primary hover:text-on-primary disabled:opacity-35 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {WEEKDAY_LABELS.map((dayName) => (
              <span
                key={dayName}
                className="text-center font-label text-[11px] uppercase tracking-wider text-secondary py-1"
              >
                {dayName}
              </span>
            ))}
          </div>

          {/* Calendar Day Grid */}
          <div className="grid grid-cols-7 gap-1" role="grid">
            {calendarCells.map((dayNum, index) => {
              if (dayNum === null) {
                return <span key={`empty-${index}`} aria-hidden="true" />;
              }

              const iso = toIsoDate(viewYear, viewMonth0, dayNum);
              const isDisabled = Boolean(
                minDate && compareIsoDates(iso, minDate) < 0,
              );
              const isSelected = iso === value;
              const isToday = iso === todayDate;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  aria-disabled={isDisabled}
                  aria-pressed={isSelected}
                  aria-label={formatIsoToIndian(iso)}
                  onClick={() => {
                    if (isDisabled) return;
                    onChange(iso);
                    setIsOpen(false);
                  }}
                  className={`h-9 w-full rounded font-mono text-xs tabular-nums inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? "bg-primary text-on-primary font-bold shadow-sm"
                      : isDisabled
                        ? "text-on-surface-muted/35 cursor-not-allowed"
                        : isToday
                          ? "border border-accent bg-accent/15 text-primary font-bold hover:bg-primary/15"
                          : "text-on-surface hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Footer Hint & Close */}
          <div className="mt-2.5 pt-2 border-t border-outline-variant/60 flex items-center justify-between text-[11px] text-on-surface-muted">
            <span>Format: DD/MM/YYYY</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="font-label text-label-sm text-secondary hover:text-primary underline-offset-2 hover:underline px-1 py-0.5"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
