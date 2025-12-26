import { memo, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from "react-native-reanimated";
import { CalendarDay, ITEM_WIDTH } from "../types/CalendarTypes";

type Props = {
    item: CalendarDay
    isSelected: boolean
    handleDateOnPress: (item: string) => void
    buttonStates: boolean
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedText = Animated.createAnimatedComponent(Text);

const DayItemComponent = ({ item, isSelected, handleDateOnPress, buttonStates }: Props) => {
    const isPastOrFutureMonth = !item.isCurrentMonth;

    const scale = useSharedValue(1);
    const selectedProgress = useSharedValue(isSelected ? 1 : 0);

    useEffect(() => {
        selectedProgress.value = withTiming(isSelected ? 1 : 0, {
            duration: 300,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSelected]);

    const animatedContainerStyle = useAnimatedStyle(() => {
        const backgroundColor = interpolateColor(
            selectedProgress.value,
            [0, 1],
            ['transparent', 'green']
        );

        return {
            transform: [{ scale: scale.value }],
            backgroundColor,
        };
    });

    const isDisabled = buttonStates || isPastOrFutureMonth;

    const animatedTextStyle = useAnimatedStyle(() => {
        const baseColor = isDisabled
            ? '#b7b6b6ff'
            : (isPastOrFutureMonth ? '#b7b6b6ff' : '#000000');

        const textColor = interpolateColor(
            selectedProgress.value,
            [0, 1],
            [baseColor, '#FFFFFF']
        );

        return {
            color: textColor,
        };
    });

    const handlePressIn = () => {
        scale.value = withSpring(0.9, {
            damping: 15,
            stiffness: 300,
        });
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, {
            damping: 15,
            stiffness: 300,
        });
    };

    return (
        <View style={styles.dayContainer}>
            <AnimatedTouchableOpacity
                activeOpacity={1}
                disabled={isDisabled}
                onPress={() => handleDateOnPress(item.formattedDate)}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={[
                    styles.dayBox,
                    animatedContainerStyle,
                    item.isToday && styles.todayContainer,
                    isDisabled && styles.disabledDay
                ]}
            >
                <AnimatedText style={[
                    styles.textBase,
                    isPastOrFutureMonth && styles.disabledTextSize,
                    animatedTextStyle
                ]}>
                    {item.date.date()}
                </AnimatedText>
            </AnimatedTouchableOpacity>
        </View>
    );
}

export const DayItem = memo(DayItemComponent);

const styles = StyleSheet.create({
    dayContainer: {
        width: ITEM_WIDTH,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dayBox: {
        width: ITEM_WIDTH * 0.8,
        height: ITEM_WIDTH * 0.8,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 99,
    },
    textBase: {
        fontSize: 16,
        fontWeight: '600',
    },
    disabledTextSize: {
        fontSize: 14,
    },
    todayContainer: {
        borderRadius: 999,
        borderColor: '#b7b6b6ff',
        borderWidth: 1
    },
    disabledDay: {
        opacity: 1,
    }
})