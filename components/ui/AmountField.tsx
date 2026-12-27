import type { Ref } from "react";
import type { TextInput } from "react-native";
import { groupDigits, parseAmount } from "@/lib/money";
import { TextField, type TextFieldProps } from "./TextField";

type Props = Omit<TextFieldProps, "value" | "onChange" | "onChangeText" | "keyboardType"> & {
  value: number | null;
  onChange: (value: number | null) => void;
  ref?: Ref<TextInput>;
};

/** Montant en francs : les milliers se séparent pendant la saisie. */
export function AmountField({ value, onChange, ...field }: Props) {
  return (
    <TextField
      {...field}
      keyboardType="number-pad"
      value={value === null ? "" : groupDigits(value)}
      onChangeText={(text) => onChange(parseAmount(text))}
    />
  );
}
