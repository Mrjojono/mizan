import { StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { NoteCard } from "@/components/ui/NoteCard";
import { colors, radius, space, type } from "@/theme";
import type { Page, Part } from "../pages";

function PartView({ part }: { part: Part }) {
  switch (part.kind) {
    case "text":
      return <Text style={styles.text}>{part.text}</Text>;
    case "key":
      return <NoteCard title="À retenir" text={part.text} />;
    case "image":
      return (
        <View style={styles.list}>
          <Image source={part.url} contentFit="cover" accessibilityLabel={part.caption} style={styles.image} />
          {part.caption ? <Text style={styles.caption}>{part.caption}</Text> : null}
        </View>
      );
    case "list":
      return (
        <View style={styles.list}>
          {part.intro ? <Text style={styles.text}>{part.intro}</Text> : null}
          {part.items.map((item, index) => (
            <View key={item} accessible style={styles.item}>
              {part.ordered ? <Text style={styles.mark}>{index + 1}.</Text> : <View style={styles.dot} />}
              <Text style={[styles.text, styles.grow]}>{item}</Text>
            </View>
          ))}
        </View>
      );
  }
}

/** Une page à lire. Sans titre à elle, elle garde celui de la leçon en petit. */
export function ReadPage({ page, lesson }: { page: Extract<Page, { kind: "read" }>; lesson: string }) {
  return (
    <>
      <Text accessibilityRole="header" style={page.title ? styles.title : styles.lesson}>
        {page.title ?? lesson}
      </Text>
      {page.parts.map((part, index) => (
        <PartView key={index} part={part} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  title: { ...type.title1, color: colors.ink },
  lesson: { ...type.bodyBold, color: colors.muted },
  text: { ...type.body, color: colors.ink },
  grow: { flex: 1 },
  list: { gap: space.md },
  item: { flexDirection: "row", gap: space.md },
  dot: { width: 8, height: 8, marginTop: 9, borderRadius: radius.full, backgroundColor: colors.lagoon },
  mark: { ...type.bodyBold, color: colors.lagoonText },
  image: { marginHorizontal: -space.lg, aspectRatio: 16 / 9, backgroundColor: colors.mist },
  caption: { ...type.small, color: colors.muted },
});
