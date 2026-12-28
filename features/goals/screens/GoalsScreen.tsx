import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import { SavingsBox } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { LoadFailed } from "@/components/ui/LoadFailed";
import { NoteCard } from "@/components/ui/NoteCard";
import { TabScreen } from "@/components/ui/TabScreen";
import { Skeleton } from "@/components/ui/Skeleton";
import { useRefresh } from "@/features/sources/hooks/useAutoSync";
import { isFailure } from "@/lib/errors";
import { formatFcfa } from "@/lib/money";
import { countOf } from "@/lib/words";
import { Cascade, CountUp } from "@/motion";
import { colors } from "@/theme";
import { GoalRow } from "../components/GoalRow";
import { SavingsHabits } from "../components/SavingsHabits";
import { useAvailable } from "../hooks/useAvailable";
import { useGoals } from "../hooks/useGoals";
import { styles } from "./GoalsScreen.styles";

/** Onglet Objectifs : le total mis de côté, puis chaque projet. */
export function GoalsScreen() {
  const router = useRouter();
  const refresh = useRefresh();
  const { goals, monthly, saved, isLoading, error } = useGoals();
  const available = useAvailable();
  const tooMuch = available !== null && monthly > Math.max(0, available);
  const failed = goals.length === 0 && isFailure(error);
  const create = () => router.push("/goal/new");

  return (
    <TabScreen onRefresh={refresh}>
      <View style={styles.top}>
        <Text accessibilityRole="header" style={styles.title}>
          Objectifs
        </Text>
        <IconButton filled label="Nouvel objectif" onPress={create}>
          <Plus size={24} color={colors.ink} />
        </IconButton>
      </View>
      {isLoading ? <Skeleton amount rows={3} /> : null}
      {failed ? <LoadFailed title="Vos objectifs n’ont pas pu être chargés" onRetry={refresh} /> : null}
      {!isLoading && !failed && goals.length === 0 ? (
        <View style={styles.empty}>
          <SavingsBox size={150} />
          <Text style={styles.text}>
            Un projet, un montant, une date. Mizan calcule combien garder chaque mois.
          </Text>
          <Button label="Créer mon premier objectif" onPress={create} />
        </View>
      ) : null}
      {goals.length > 0 ? (
        <Cascade>
          <View>
            <CountUp value={saved} style={styles.amount} />
            <Text style={styles.label}>mis de côté pour {countOf(goals.length, "objectif")}</Text>
          </View>
          {tooMuch ? (
            <NoteCard
              tone="attention"
              title="Vos objectifs demandent trop"
              text={
                available > 0
                  ? `${formatFcfa(monthly)} par mois, pour ${formatFcfa(available)} disponibles. Repoussez une date pour alléger.`
                  : `${formatFcfa(monthly)} par mois, alors qu’il ne vous reste rien en ce moment. Repoussez une date pour alléger.`
              }
            />
          ) : null}
          {goals.map((goal, index) => (
            <GoalRow
              key={goal.id}
              goal={goal}
              index={index}
              onPress={() => router.push({ pathname: "/goal/[id]", params: { id: goal.id } })}
            />
          ))}
        </Cascade>
      ) : null}
      <SavingsHabits />
    </TabScreen>
  );
}
