import { useMemo, useState } from "react";
import { Button, ScrollView, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Calendar } from "@/components/Calendar";
import dayjs from "dayjs";

const DATE_PATTERN = "DD MMMM dddd YYYY";

export default function HomeScreen() {
  const { top: TOP_INSETS } = useSafeAreaInsets();
  const [selectedDates, setSelectedDates] = useState<string[]>([]);

  const isUserHasSelectedDate = useMemo(() => selectedDates.length > 0, [selectedDates])

  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={[styles.selectedDateContainer, { marginTop: TOP_INSETS }]}
      scrollEnabled={isUserHasSelectedDate}
    >
      <Calendar
        canSelectMultipleDates
        selectedDays={selectedDates}
        setSelectedDays={setSelectedDates}
        onDateSelect={() => { }}
        onMonthChange={() => { }}
      />

      {isUserHasSelectedDate && <Button
        onPress={() => setSelectedDates([])}
        title="Tarihleri Temizle"
        disabled={selectedDates.length === 0}
        color='green'
      />}

      {selectedDates.map((day) => (
        <Text key={day}>{dayjs(day).format(DATE_PATTERN)}</Text>
      ))}
    </ScrollView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",

  },
  scrollContainer: {
    flex: 1
  },
  selectedDateContainer: {
    gap: 8,
    paddingHorizontal: 20
  },
});
