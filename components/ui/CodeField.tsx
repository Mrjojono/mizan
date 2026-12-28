import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { FieldError } from "./FieldError";
import { styles } from "./CodeField.styles";

type Props = {
  value: string;
  onChange: (code: string) => void;
  /** Appelé dès que le dernier chiffre est saisi. */
  onComplete?: (code: string) => void;
  length?: number;
  error?: string;
  label?: string;
};

export function CodeField({ value, onChange, onComplete, length = 6, error, label = "Code reçu" }: Props) {
  const [focused, setFocused] = useState(false);

  const handleChange = (text: string) => {
    const code = text.replace(/\D/g, "").slice(0, length);
    onChange(code);
    if (code.length === length && code !== value) onComplete?.(code);
  };

  return (
    <View style={styles.field}>
      <View>
        <View style={styles.row} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {Array.from({ length }, (_, i) => (
            <View
              key={i}
              style={[
                styles.box,
                focused && i === Math.min(value.length, length - 1) && styles.boxActive,
                !!error && styles.boxError,
              ]}
            >
              <Text style={styles.digit}>{value[i] ?? ""}</Text>
            </View>
          ))}
        </View>
        <TextInput
          accessibilityLabel={`${label}, ${length} chiffres`}
          value={value}
          onChangeText={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          keyboardType="number-pad"
          autoComplete="one-time-code"
          textContentType="oneTimeCode"
          maxLength={length + 4}
          caretHidden
          autoFocus
          style={styles.input}
        />
      </View>
      {error ? <FieldError message={error} /> : null}
    </View>
  );
}
