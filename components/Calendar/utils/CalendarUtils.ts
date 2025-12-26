import dayjs from "dayjs";
import { CalendarDay, FIELDS } from "../types/CalendarTypes";

export const generateCalendarGrid = (viewDate: dayjs.Dayjs) => {
    const startOfMonth = viewDate.startOf('month');

    const startDay = startOfMonth.day();
    const offset = startDay === 0 ? 6 : startDay - 1

    const calendarGrid: CalendarDay[] = []

    let firstRenderDate = startOfMonth.subtract(offset, 'day')

    for (let index = 0; index < FIELDS; index++) {
        const currentDate = firstRenderDate.add(index, 'day')
        calendarGrid.push({
            date: currentDate,
            isCurrentMonth: currentDate.month() === viewDate.month(),
            isToday: currentDate.isSame(dayjs(), 'day'),
            formattedDate: currentDate.format('YYYY-MM-DD')
        })
    }

    return calendarGrid
}