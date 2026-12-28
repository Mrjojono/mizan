import { StyleSheet } from "react-native";
import { colors } from "@/theme";
import { CUP, MARK } from "./launchShape";

const k = MARK / 96;

export const styles = StyleSheet.create({
  app: { flex: 1 },
  cover: { alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: colors.saffron },
  mark: { transformOrigin: [CUP.x * k, CUP.y * k, 0] },
});

/** Disque de la couleur de la coupe, centré sur elle et assez grand pour couvrir tout l'écran. */
export function discStyleFor(width: number, height: number) {
  const x = width / 2 + (CUP.x - 48) * k;
  const y = height / 2 + (CUP.y - 48) * k;
  const radius = Math.hypot(x, y);
  return {
    position: "absolute",
    left: x - radius,
    top: y - radius,
    width: radius * 2,
    height: radius * 2,
    borderRadius: radius,
    backgroundColor: colors.saffronSoft,
  } as const;
}
