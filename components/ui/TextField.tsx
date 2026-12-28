import { useState, type ReactNode, type Ref } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";
import { colors } from "@/theme";
import { FieldError } from "./FieldError";
import { styles } from "./TextField.styles";

export type TextFieldProps = Omit<TextInputProps, "style"> & {
  label: string;
  hint?: string;
  error?: string;
  /** Bouton à droite du champ, par exemple l'œil du mot de passe. */
  right?: ReactNode;
  ref?: Ref<TextInput>;
};

export function TextField({ label, hint, error, right, onFocus, onBlur, ...input }: TextFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.box, focused && styles.boxFocused, !!error && styles.boxError]}>
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={hint}
          placeholderTextColor={colors.muted}
          selectionColor={colors.lagoon}
          {...input}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={styles.input}
        />
        {right}
      </View>
      {error ? <FieldError message={error} /> : null}
      {!error && hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}
