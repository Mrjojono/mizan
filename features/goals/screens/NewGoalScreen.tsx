import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { TextField } from "@/components/ui/TextField";
import { haptic } from "@/motion";
import { space } from "@/theme";
import { ChoiceTile } from "../components/ChoiceTile";
import { GOAL_KINDS } from "../components/kinds";

/** Étape 1 : choisir un projet, ou lui donner un nom. */
export function NewGoalScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [checked, setChecked] = useState(false);
  const isKind = GOAL_KINDS.some(({ label }) => label === name);

  const next = () => {
    setChecked(true);
    if (!name.trim()) return haptic.error();
    router.push({ pathname: "/goal/amount", params: { name: name.trim() } });
  };

  return (
    <FormScreen
      title="Pour quel projet mettez-vous de côté ?"
      step="Étape 1 sur 2"
      footer={<Button label="Continuer" onPress={next} />}
    >
      <View accessibilityRole="radiogroup" style={styles.grid}>
        {GOAL_KINDS.map(({ label, Icon }) => (
          <View key={label} style={styles.cell}>
            <ChoiceTile label={label} Icon={Icon} selected={name === label} onPress={() => setName(label)} />
          </View>
        ))}
      </View>
      <TextField
        label="Autre chose"
        placeholder="Donnez-lui un nom"
        maxLength={40}
        value={isKind ? "" : name}
        onChangeText={setName}
        error={checked && !name.trim() ? "Choisissez un projet, ou écrivez son nom." : undefined}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: space.md },
  cell: { width: "48%" },
});
