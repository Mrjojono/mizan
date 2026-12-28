import { Switch } from "react-native";
import { colors } from "@/theme";
import { Point } from "./Point";

type Props = {
  icon: Parameters<typeof Point>[0]["icon"];
  title: string;
  text: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

export function SwitchRow({ icon, title, text, value, onChange }: Props) {
  return (
    <Point
      icon={icon}
      title={title}
      text={text}
      right={
        <Switch
          accessibilityLabel={title}
          value={value}
          onValueChange={onChange}
          trackColor={{ false: colors.line, true: colors.ink }}
          thumbColor={colors.white}
          ios_backgroundColor={colors.line}
        />
      }
    />
  );
}
