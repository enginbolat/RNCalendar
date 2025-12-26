import { IconSymbol } from "@/components/ui/icon-symbol";

import { memo } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { SFSymbols7_0 } from "sf-symbols-typescript";

type Props = {
  onPress: () => void;
  icon: SFSymbols7_0;
  disabled?: boolean;
  accessibilityLabel?: string;
};

const DateNavigateButtonsComponent = ({ onPress, icon, disabled, accessibilityLabel }: Props) => (
  <TouchableOpacity
    activeOpacity={0.6}
    onPress={onPress}
    style={[styles.container, disabled && styles.disabledContainer]}
    disabled={disabled}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
  >
    <IconSymbol size={12} name={icon} color="black" />
  </TouchableOpacity>
);

export const DateNavigateButton = memo(DateNavigateButtonsComponent);

const styles = StyleSheet.create({
  container: {
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.1)",
    width: 48,
    height: 48,
  },
  disabledContainer: {
    backgroundColor: "rgba(0,0,0,0.04)",
  },
});
