import { useLocalSearchParams, useRouter } from "expo-router";
import { View } from "react-native";
import { Button } from "@/components/ui/Button";
import { FormScreen } from "@/components/ui/FormScreen";
import { useEducationPath } from "@/queries/useEducation";
import { space } from "@/theme";
import { LessonRow } from "../components/LessonRow";
import { LoadState } from "../components/LoadState";
import { nextLesson } from "../pages";

/** Un parcours : ses leçons dans l'ordre, et un seul bouton pour continuer. */
export function PathScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: path, isLoading, refetch } = useEducationPath(id);
  if (!path) return <LoadState loading={isLoading} onRetry={() => void refetch()} />;

  const lessons = [...path.lessons].sort((a, b) => a.order - b.order);
  const next = nextLesson(lessons);
  const open = (lessonId: string) => router.push({ pathname: "/education/lesson/[id]", params: { id: lessonId } });

  return (
    <FormScreen
      title={path.title}
      subtitle={path.description ?? undefined}
      footer={
        next ? (
          <Button label={path.completedLessons > 0 ? "Continuer" : "Commencer"} onPress={() => open(next.id)} />
        ) : (
          <Button label="Voir les autres parcours" onPress={() => router.back()} />
        )
      }
    >
      <View style={{ gap: space.md }}>
        {lessons.map((lesson, index) => (
          <LessonRow key={lesson.id} lesson={lesson} rank={index + 1} current={lesson.id === next?.id} onPress={() => open(lesson.id)} />
        ))}
      </View>
    </FormScreen>
  );
}
