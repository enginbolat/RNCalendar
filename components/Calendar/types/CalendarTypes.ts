import dayjs from "dayjs";
import { Dimensions } from "react-native";

export type CalendarDay = {
    date: dayjs.Dayjs;
    isCurrentMonth: boolean;
    isToday: boolean;
    formattedDate: string
}

export const DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']

export const { width } = Dimensions.get('window');
export const CONTAINER_PADDING = 42;
export const ITEM_WIDTH = (width - CONTAINER_PADDING) / 7;
export const FIELDS = 42