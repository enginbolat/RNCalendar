import dayjs from "dayjs";
import { useEffect, useMemo, useState } from "react";
import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { generateCalendarGrid } from "../utils/CalendarUtils";

export const useCalendar = (
  canSelectMultipleDates: boolean,
  selectedDates: string[],
  setSelectedDates: (dates: string[]) => void,
  initialDate?: string | dayjs.Dayjs,
  onDateSelect?: (date: string) => void,
  onMonthChange?: (month: dayjs.Dayjs) => void
) => {
  const [viewData, setViewData] = useState(() => {
    if (initialDate) {
      return typeof initialDate === "string"
        ? dayjs(initialDate)
        : initialDate;
    }
    return dayjs();
  });

  const grid = useMemo(() => generateCalendarGrid(viewData), [viewData]);

  const opacity = useSharedValue(1);
  const monthKey = viewData.format("YYYY-MM");

  useEffect(() => {
    opacity.value = 0;
    opacity.value = withTiming(1, { duration: 300 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monthKey]);

  const toggleDate = (dateStr: string) => {
    if (selectedDates.includes(dateStr)) {
      setSelectedDates(selectedDates.filter((x) => x !== dateStr));
      onDateSelect?.(dateStr);
      return;
    } else if (selectedDates.length === 1 && !canSelectMultipleDates) {
      return;
    }
    setSelectedDates([...selectedDates, dateStr]);
    onDateSelect?.(dateStr);
  };

  const changeMonth = (type: "prev" | "next") => {
    if (type === "prev") {
      setViewData((prev) => {
        const newDate = prev.subtract(1, "month");
        onMonthChange?.(newDate);
        return newDate;
      });
    } else {
      setViewData((prev) => {
        const newDate = prev.add(1, "month");
        onMonthChange?.(newDate);
        return newDate;
      });
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  return {
    viewData,
    selectedDates,
    grid,
    toggleDate,
    changeMonth,
    animatedStyle,
  };
};
