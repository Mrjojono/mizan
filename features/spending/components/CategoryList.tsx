import { useState } from "react";
import { useRouter } from "expo-router";
import { categoryOf } from "@/components/money/categories";
import { DetailSheet, type Detail } from "@/components/ui/DetailSheet";
import { Section } from "@/components/ui/Section";
import { addMonths, currentMonth, inMonth, monthYear, type YearMonth } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { useExpensesCategories } from "@/queries/useAnalysis";
import type { CategoryDto } from "@/types/analytics";
import { useCaps } from "../capStore";
import { CategoryRow, percentText } from "./CategoryRow";

function changeText(change: number) {
  if (change === 0) return "Pareil";
  return change > 0 ? `${formatFcfa(change)} de plus` : `${formatFcfa(-change)} de moins`;
}

/** Où part l'argent d'un mois. Toucher une catégorie la compare au mois d'avant. */
export function CategoryList({ title, month, categories }: { title: string; month: YearMonth; categories: CategoryDto[] }) {
  const router = useRouter();
  const [opened, setOpened] = useState<CategoryDto | null>(null);
  const before = addMonths(month, -1);
  const { data: past } = useExpensesCategories(before);
  const { caps } = useCaps();
  /** Un plafond ne vaut que pour le mois en cours : on ne juge pas les mois passés avec. */
  const isNow = monthYear(month) === monthYear(currentMonth());

  const detailOf = ({ category, amount, percent }: CategoryDto): Detail => {
    const cap = isNow ? caps[category] : undefined;
    const gestures = { label: "Voir les gestes possibles", onPress: () => router.push("/conseils") };
    const previous = past?.categories.find((item) => item.category === category)?.amount;
    return {
      title: categoryOf(category).label,
      text: `${inMonth(month.month)}, ${percentText(percent)} de vos dépenses`,
      amount: formatFcfa(amount),
      rows: [
        ...(previous === undefined
          ? []
          : [
              { label: inMonth(before.month), value: formatFcfa(previous) },
              { label: "Différence", value: changeText(amount - previous) },
            ]),
        ...(cap === undefined ? [] : [{ label: "Plafond", value: formatFcfa(cap) }]),
      ],
      ...(isNow
        ? {
            action: {
              label: cap === undefined ? "Fixer un plafond" : "Changer le plafond",
              onPress: () => router.push({ pathname: "/cap/[category]", params: { category } }),
            },
            secondary: gestures,
          }
        : { action: gestures }),
    };
  };

  return (
    <Section title={title}>
      {[...categories]
        .sort((a, b) => b.amount - a.amount)
        .map((category, index) => (
          <CategoryRow
            key={category.category}
            category={category}
            cap={isNow ? caps[category.category] : undefined}
            index={index}
            onPress={() => setOpened(category)}
          />
        ))}
      <DetailSheet detail={opened && detailOf(opened)} onClose={() => setOpened(null)} />
    </Section>
  );
}
