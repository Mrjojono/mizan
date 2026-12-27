import { TextField, type TextFieldProps } from "@/components/ui/TextField";

export function EmailField(props: Omit<TextFieldProps, "label">) {
  return (
    <TextField
      label="Adresse email"
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="email"
      textContentType="emailAddress"
      returnKeyType="next"
      submitBehavior="submit"
      {...props}
    />
  );
}
