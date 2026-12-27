import { BookOpen, CreditCard, PiggyBank, ReceiptText, type LucideIcon } from "lucide-react-native";
import { useRouter } from "expo-router";
import { ListRow } from "@/components/ui/ListRow";
import type { IconTone } from "@/components/ui/RoundIcon";
import type { PathSummary } from "@/types/education";
import { topicOf, type Topic } from "../pages";

const LOOKS: Record<Topic, { Icon: LucideIcon; tone: IconTone }> = {
  budget: { Icon: ReceiptText, tone: "spent" },
  savings: { Icon: PiggyBank, tone: "good" },
  credit: { Icon: CreditCard, tone: "neutral" },
  other: { Icon: BookOpen, tone: "neutral" },
};

function progressOf({ totalLessons, completedLessons, isCompleted }: PathSummary) {
  if (isCompleted) return "Terminé";
  const lessons = `${totalLessons} leçon${totalLessons > 1 ? "s" : ""}`;
  return completedLessons > 0 ? `${completedLessons} sur ${lessons}` : lessons;
}

export function PathRow({ path }: { path: PathSummary }) {
  const router = useRouter();
  const { Icon, tone } = LOOKS[topicOf(path)];
  return (
    <ListRow
      icon={(p) => <Icon {...p} />}
      tone={tone}
      title={path.title}
      text={progressOf(path)}
      onPress={() => router.push({ pathname: "/education/path/[id]", params: { id: path.id } })}
    />
  );
}
