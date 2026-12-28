import { useState } from "react";
import { useRouter } from "expo-router";
import { categoryOf } from "@/components/money/categories";
import { DetailSheet, type Detail } from "@/components/ui/DetailSheet";
import { Section } from "@/components/ui/Section";
import { addMonths, inMonth, type YearMonth } from "@/lib/dates";
import { formatFcfa } from "@/lib/money";
import { useExpensesCategories } from "@/queries/useAnalysis";
import type { CategoryDto } from "@/types/analytics";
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

  const detailOf = ({ category, amount, percent }: CategoryDto): Detail => {
    const previous = past?.categories.find((item) => item.category === category)?.amount;
    return {
      title: categoryOf(category).label,
      text: `${inMonth(month.month)}, ${percentText(percent)} de vos dépenses`,
      amount: formatFcfa(amount),
      rows:
        previous === undefined
          ? []
          : [
              { label: inMonth(before.month), value: formatFcfa(previous) },
              { label: "Différence", value: changeText(amount - previous) },
            ],
      action: { label: "Voir les gestes possibles", onPress: () => router.push("/conseils") },
    };
  };

  return (
    <Section title={title}>
      {[...categories]
        .sort((a, b) => b.amount - a.amount)
        .map((category, index) => (
          <CategoryRow key={category.category} category={category} index={index} onPress={() => setOpened(category)} />
        ))}
      <DetailSheet detail={opened && detailOf(opened)} onClose={() => setOpened(null)} />
    </Section>
  );
}
