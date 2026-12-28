import { ActivityIndicator, Text, type StyleProp, type ViewStyle } from "react-native";
import { PressableScale } from "@/motion";
import { styles, variants } from "./Button.styles";

type Props = {
  label: string;
  onPress: () => void;
  variant?: keyof typeof variants;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = "primary", loading = false, disabled = false, style }: Props) {
  const tone = variants[variant];
  const isLink = variant === "link";
  const blocked = disabled || loading;

  return (
    <PressableScale
      onPress={onPress}
      disabled={blocked}
      accessibilityRole={isLink ? "link" : "button"}
      accessibilityLabel={label}
      accessibilityState={{ disabled: blocked, busy: loading }}
      style={[
        styles.base,
        { backgroundColor: tone.background },
        isLink && styles.link,
        disabled && !loading && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={tone.text} />
      ) : (
        <Text style={[styles.label, isLink && styles.linkLabel, { color: tone.text }]}>{label}</Text>
      )}
    </PressableScale>
  );
}
