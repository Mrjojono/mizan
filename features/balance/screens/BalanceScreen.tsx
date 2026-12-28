import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Info } from "lucide-react-native";
import { AnimatedBalance, SavingsBox } from "@/components/brand";
import { Band } from "@/components/ui/Band";
import { Button } from "@/components/ui/Button";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { TabScreen } from "@/components/ui/TabScreen";
import { Skeleton } from "@/components/ui/Skeleton";
import { useRefresh } from "@/features/sources/hooks/useAutoSync";
import { Cascade, CountUp } from "@/motion";
import { useScore, useScoreHistory } from "@/queries/useScore";
import { NoScore } from "../components/NoScore";
import { PartRow } from "../components/PartRow";
import { ScoreHistory } from "../components/ScoreHistory";
import { changeSince, partsOf, summaryOf, tiltFromScore } from "../score";
import { styles } from "./BalanceScreen.styles";

/** Onglet Équilibre : le score, ce qui le compose, et la suite. */
export function BalanceScreen() {
  const router = useRouter();
  const refresh = useRefresh();
  const { data, isLoading, error } = useScore();
  const { data: past } = useScoreHistory();

  const parts = data ? partsOf(data) : [];
  const history = [...(past?.history ?? [])].sort((a, b) => a.month.localeCompare(b.month));
  const change = data ? changeSince(history, data.globalScore) : null;
  const heavy = !!data && data.globalScore < 50;

  return (
    <TabScreen onRefresh={refresh}>
      <Text accessibilityRole="header" style={styles.title}>
        Votre équilibre
      </Text>
      {isLoading ? <Skeleton band amount rows={4} /> : null}
      {!isLoading && !data ? <NoScore error={error} onRetry={refresh} /> : null}
      {data ? (
        <Cascade>
          <Band tone={heavy ? "attention" : "good"}>
            <View style={styles.visual}>
              <AnimatedBalance
                size={290}
                left={<SavingsBox size={96} />}
                tilt={tiltFromScore(data.globalScore)}
                label={heavy ? "Vos dépenses pèsent plus que votre épargne" : "Votre épargne tient face à vos dépenses"}
              />
            </View>
            <Text style={styles.summary}>{summaryOf(parts)}</Text>
          </Band>
          <View style={styles.score}>
            <CountUp plain value={data.globalScore} style={styles.number} />
            <View style={styles.scoreTexts}>
              <Text style={styles.unit}>points sur 100</Text>
              {change ? <Text style={styles.change}>{change}</Text> : null}
            </View>
          </View>
          <Section title="Ce qui le compose">
            {parts.map((part, index) => (
              <PartRow
                key={part.id}
                part={part}
                index={index}
                onPress={() => router.push({ pathname: "/balance/[part]", params: { part: part.id } })}
              />
            ))}
          </Section>
          <Button label="Voir mon plan" onPress={() => router.push("/conseils")} />
          {history.length > 1 ? <ScoreHistory history={history} /> : null}
          <ListRow
            icon={(p) => <Info {...p} />}
            title="Comment le score est calculé"
            text="Quatre poids, et rien d’autre"
            onPress={() => router.push("/balance/how")}
          />
        </Cascade>
      ) : null}
    </TabScreen>
  );
}
