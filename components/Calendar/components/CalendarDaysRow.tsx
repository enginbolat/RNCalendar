import { StyleSheet, Text, View } from 'react-native';
import { DAYS } from '../types/CalendarTypes';

export const DaysRow = () => (
    <View style={styles.container}>
        {DAYS.map((day) => (
            <Text key={day}>{day}</Text>
        ))}
    </View>
)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
    }
})