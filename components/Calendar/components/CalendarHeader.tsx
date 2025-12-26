import React, { memo, useEffect } from "react";
import { StyleSheet, View } from "react-native";

import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { DateNavigateButton } from "./DateNavigateButtons";

type HeaderProps = {
  month: string;
  onPress: (type: "prev" | "next") => void;
  disabledNextMonthButton?: boolean;
  disabledPrevMonthButton?: boolean;
};

const CalendarHeaderComponent = ({
  month,
  onPress,
  disabledNextMonthButton,
  disabledPrevMonthButton,
}: HeaderProps) => {
  const titleOpacity = useSharedValue(1);

  useEffect(() => {
    titleOpacity.value = 0;
    titleOpacity.value = withTiming(1, { duration: 900 });
  }, [month]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: titleOpacity.value,
    };
  });

  return (
    <View style={styles.container}>
      <DateNavigateButton
        onPress={() => onPress("prev")}
        icon="chevron.left"
        disabled={disabledPrevMonthButton}
        accessibilityLabel="Previous Month"
      />
      <Animated.Text style={[styles.title, animatedStyle]}>{month.toUpperCase()}</Animated.Text>
      <DateNavigateButton
        onPress={() => onPress("next")}
        icon="chevron.right"
        disabled={disabledNextMonthButton}
        accessibilityLabel="Next Month"
      />
    </View>
  )
};

export const CalendarHeader = memo(CalendarHeaderComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontWeight: "600",
    fontSize: 24,
  },
});
