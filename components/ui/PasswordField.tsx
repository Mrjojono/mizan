import { useState } from "react";
import { Eye, EyeOff } from "lucide-react-native";
import { colors } from "@/theme";
import { IconButton } from "./IconButton";
import { TextField, type TextFieldProps } from "./TextField";

type Props = Omit<TextFieldProps, "right" | "secureTextEntry"> & {
  /** true pour un nouveau mot de passe : le téléphone propose d'en créer un. */
  isNew?: boolean;
};

export function PasswordField({ isNew = false, ...field }: Props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <TextField
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete={isNew ? "new-password" : "current-password"}
      textContentType={isNew ? "newPassword" : "password"}
      // Le clavier reste ouvert si la saisie est refusée.
      submitBehavior="submit"
      {...field}
      secureTextEntry={!visible}
      right={
        <IconButton
          label={visible ? "Cacher le mot de passe" : "Voir le mot de passe"}
          onPress={() => setVisible((v) => !v)}
        >
          <Icon size={22} color={colors.ink} />
        </IconButton>
      }
    />
  );
}
