import { memo, useCallback } from "react";
import { FlatList, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import dayjs from "dayjs";
import "dayjs/locale/tr";

import { CalendarHeader, DayItem, DaysRow } from "./components";
import { useCalendar } from "./hooks/useCalendar";
import { styles } from "./style";
import { CalendarDay } from "./types/CalendarTypes";

dayjs.locale("tr");

type Props = {
  canSelectMultipleDates?: boolean;
  selectedDays: string[];
  setSelectedDays: (dates: string[]) => void;
  disabledNextMonthButton?: boolean;
  disabledPrevMonthButton?: boolean;
  minDate?: string | dayjs.Dayjs;
  maxDate?: string | dayjs.Dayjs;
  disabledDates?: string[];
  initialDate?: string | dayjs.Dayjs;
  onDateSelect?: (date: string) => void;
  onMonthChange?: (month: dayjs.Dayjs) => void;
};

const CalendarComponent = (props: Props) => {
  const {
    canSelectMultipleDates = false,
    selectedDays = [],
    setSelectedDays,
    disabledNextMonthButton,
    disabledPrevMonthButton,
    minDate,
    maxDate,
    disabledDates = [],
    initialDate,
    onDateSelect,
    onMonthChange,
  } = props;

  const {
    viewData,
    selectedDates,
    grid,
    toggleDate,
    changeMonth,
    animatedStyle,
  } = useCalendar(
    canSelectMultipleDates,
    selectedDays,
    setSelectedDays,
    initialDate,
    onDateSelect,
    onMonthChange
  );

  const renderItem = useCallback(({
    item,
    index,
  }: {
    item: CalendarDay;
    index: number;
  }) => {
    const isSelected = selectedDates.includes(item.formattedDate);
    const buttonStates =
      !canSelectMultipleDates && !isSelected && selectedDates.length > 0;

    const isDisabledByDateRange = (() => {
      if (minDate) {
        const min = typeof minDate === "string" ? dayjs(minDate) : minDate;
        if (item.date.isBefore(min, "day")) {
          return true;
        }
      }
      if (maxDate) {
        const max = typeof maxDate === "string" ? dayjs(maxDate) : maxDate;
        if (item.date.isAfter(max, "day")) {
          return true;
        }
      }
      return false;
    })();

    const isDisabledByCustomDates = disabledDates.includes(
      item.formattedDate
    );

    return (
      <Animated.View
        entering={FadeIn.delay(index * 10).duration(200)}
        style={styles.dayItemContainer}
      >
        <DayItem
          item={item}
          isSelected={isSelected}
          buttonStates={
            buttonStates || isDisabledByDateRange || isDisabledByCustomDates
          }
          handleDateOnPress={toggleDate}
        />
      </Animated.View>
    );
  }, [
    selectedDates,
    minDate,
    maxDate,
    disabledDates,
    canSelectMultipleDates,
    toggleDate
  ]);

  return (
    <View>
      <CalendarHeader
        month={viewData.format("MMMM YYYY")}
        onPress={changeMonth}
        disabledNextMonthButton={disabledNextMonthButton}
        disabledPrevMonthButton={disabledPrevMonthButton}
      />
      <Animated.View style={animatedStyle}>
        <FlatList
          ListHeaderComponent={<DaysRow />}
          data={grid}
          renderItem={renderItem}
          contentContainerStyle={styles.contentContainer}
          numColumns={7}
          keyExtractor={(item, index) => `${item.date}-${index}`}
          columnWrapperStyle={styles.row}
          scrollEnabled={false}
        />
      </Animated.View>
    </View>
  );
};

export const Calendar = memo(CalendarComponent);
