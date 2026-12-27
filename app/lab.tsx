import { useState, type ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Redirect, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AnimatedBalance,
  MarkOnInk,
  Coin,
  Cowrie,
  CowrieBack,
  CowrieBudget,
  CowrieCredit,
  CowrieEmpty,
  CowrieFlip,
  CowrieGold,
  CowrieMini,
  CowrieOnInk,
  CowrieOutline,
  CowrieSavings,
  Note10000,
  Note1000,
  Note2000,
  Note5000,
  SavingsBox,
  tiltFromAmounts,
  WordmarkOnInk,
} from "@/components/brand";
import { CountUp, Enter, haptic, PressableScale } from "@/motion";
import { colors, radius, space, touchTarget, type } from "@/theme";

const COWRIES = [
  ["Naturel", Cowrie],
  ["Dos", CowrieBack],
  ["Or", CowrieGold],
  ["Budget", CowrieBudget],
  ["Épargne", CowrieSavings],
  ["Crédit", CowrieCredit],
  ["Petit", CowrieMini],
  ["Trait", CowrieOutline],
  ["À gagner", CowrieEmpty],
] as const;

const MONTHS = [
  { moneyIn: 285000, moneyOut: 312000 },
  { moneyIn: 285000, moneyOut: 240000 },
  { moneyIn: 285000, moneyOut: 285000 },
];

/** Écran d'essai : dessins et mouvements de Mizan. Ouvrir avec oraapp:///lab */
export default function Lab() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [run, setRun] = useState(0);
  const [month, setMonth] = useState(0);
  const [won, setWon] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!__DEV__) return <Redirect href="/" />;

  const { moneyIn, moneyOut } = MONTHS[month];

  return (
    <ScrollView
      key={run}
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: insets.bottom + space.xxl }}
    >
      <StatusBar style="light" />
      <View style={[styles.hero, { paddingTop: insets.top + space.xl }]}>
        <MarkOnInk size={120} title="Mizan" />
        <WordmarkOnInk size={150} title="Mizan" />
        <Button light label="Revoir depuis le début" onPress={() => router.push("/replay")} />
        <Button light label="Tout rejouer" onPress={() => setRun((n) => n + 1)} />
      </View>

      <Section title="La balance">
        <AnimatedBalance
          tilt={tiltFromAmounts(moneyIn, moneyOut)}
          loading={loading}
          label={moneyOut > moneyIn ? "Vos dépenses dépassent vos revenus" : "Vos revenus couvrent vos dépenses"}
        />
        <CountUp value={moneyIn - moneyOut} style={[type.amount, { color: colors.ink }]} />
        <View style={styles.row}>
          <Button label="Autre mois" onPress={() => setMonth((m) => (m + 1) % MONTHS.length)} />
          <Button label={loading ? "Arrêter" : "Chargement"} onPress={() => setLoading((v) => !v)} />
        </View>
      </Section>

      <Section title="Le cauri gagné">
        <View style={styles.row}>
          {[Cowrie, CowrieSavings, CowrieGold].map((Face, i) => (
            <CowrieFlip key={i} revealed={won} delay={i * 140} size={72} face={<Face size={72} />} />
          ))}
        </View>
        <Button
          label={won ? "Cacher" : "Révéler"}
          onPress={() => {
            if (!won) haptic.success();
            setWon((v) => !v);
          }}
        />
      </Section>

      <Section title="Les variantes du cauri">
        <View style={styles.grid}>
          {COWRIES.map(([name, Art], i) => (
            <Enter key={name} index={i} style={styles.cell}>
              <Art size={52} />
              <Text style={[type.small, { color: colors.muted }]}>{name}</Text>
            </Enter>
          ))}
          <View style={[styles.cell, styles.night]}>
            <CowrieOnInk size={52} />
            <Text style={[type.small, { color: colors.white }]}>Sur nuit</Text>
          </View>
        </View>
      </Section>

      <Section title="Les objets">
        <View style={styles.row}>
          <SavingsBox size={110} />
          <Coin size={90} />
        </View>
        <View style={styles.grid}>
          <Note1000 size={130} />
          <Note2000 size={130} />
          <Note5000 size={130} />
          <Note10000 size={130} />
        </View>
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={[type.title2, { color: colors.ink }]}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function Button({ label, onPress, light }: { label: string; onPress: () => void; light?: boolean }) {
  return (
    <PressableScale onPress={onPress} style={[styles.button, light && { backgroundColor: colors.white }]}>
      <Text style={[type.bodyBold, { color: light ? colors.ink : colors.white }]}>{label}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  hero: { alignItems: "center", gap: space.lg, paddingBottom: space.xl, backgroundColor: colors.ink },
  section: { alignItems: "center", gap: space.lg, paddingTop: space.xxl, paddingHorizontal: space.md },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: space.md },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: space.md },
  cell: { width: 96, alignItems: "center", gap: space.sm, paddingVertical: space.sm },
  night: { backgroundColor: colors.ink, borderRadius: radius.md },
  button: {
    minHeight: touchTarget,
    justifyContent: "center",
    paddingHorizontal: space.lg,
    borderRadius: radius.full,
    backgroundColor: colors.ink,
  },
});
