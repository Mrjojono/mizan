import { useWindowDimensions, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Animated, { interpolate, interpolateColor, useAnimatedStyle } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Wordmark } from "@/components/brand";
import { Button } from "@/components/ui/Button";
import { sceneFadeIn, sceneFadeOut } from "@/motion";
import { space } from "@/theme";
import { Actions } from "../components/Actions";
import { Dots } from "../components/Dots";
import { MorphStage } from "../components/MorphStage";
import { SlideText } from "../components/SlideText";
import { STAGE } from "../components/stage";
import { BACKGROUNDS, LAST, SLIDES, STEPS } from "../content";
import { usePager } from "../hooks/usePager";
import { styles } from "./OnboardingScreen.styles";

/** Hauteurs réservées en bas de l'écran et sous la scène. */
const FOOTER = 190;
const TEXT = 140;

type Props = {
  /** Page de départ : la dernière pour une personne déjà venue. */
  start?: number;
  /** false tant que l'écran de lancement est devant. */
  play?: boolean;
  onSignUp: () => void;
  onLogin: () => void;
};

export function OnboardingScreen({ start = 0, play = true, onSignUp, onLogin }: Props) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { ref, width, position, progress, index, onScroll, goTo } = usePager(start);

  // La scène rétrécit sur les petits téléphones : le texte et les boutons gardent leur place.
  const stageWidth = Math.min(width - space.lg * 2, 380, height * 0.46);
  const stageHeight = (stageWidth * STAGE.h) / STAGE.w;
  const free = height - FOOTER - insets.bottom - stageHeight - TEXT;
  const stageTop = Math.max(insets.top + 56, free / 2);
  const textTop = stageTop + stageHeight + space.xl;
  const isLast = index === LAST;

  const background = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.get(), STEPS, BACKGROUNDS),
  }));
  const name = useAnimatedStyle(() => ({
    opacity: interpolate(progress.get(), [2.4, 3], [0, 1], "clamp"),
    transform: [{ translateY: interpolate(progress.get(), [2.4, 3], [12, 0], "clamp") }],
  }));

  return (
    <Animated.View style={[styles.screen, background]}>
      <StatusBar style="dark" />
      <View pointerEvents="none" style={[styles.stage, { top: stageTop }]}>
        <MorphStage progress={progress} index={index} width={stageWidth} play={play} />
        <Animated.View style={[styles.wordmark, name]}>
          <Wordmark size={130} />
        </Animated.View>
      </View>
      <Animated.ScrollView
        ref={ref}
        horizontal
        pagingEnabled
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        contentOffset={{ x: start * width, y: 0 }}
        onScroll={onScroll}
      >
        {SLIDES.map(({ title, text }, i) => (
          <SlideText
            key={title}
            title={title}
            text={text}
            page={i}
            width={width}
            top={textTop + (i === LAST ? 28 : 0)}
            position={position}
            progress={progress}
          />
        ))}
      </Animated.ScrollView>
      {isLast ? null : (
        <Animated.View
          entering={sceneFadeIn()}
          exiting={sceneFadeOut()}
          style={[styles.skip, { top: insets.top + space.sm }]}
        >
          <Button variant="link" label="Passer" onPress={() => goTo(LAST)} style={styles.skipButton} />
        </Animated.View>
      )}
      <View pointerEvents="box-none" style={[styles.footer, { paddingBottom: insets.bottom + space.md }]}>
        <Dots progress={progress} index={index} />
        <Actions
          progress={progress}
          isLast={isLast}
          onNext={() => goTo(index + 1)}
          onSignUp={onSignUp}
          onLogin={onLogin}
        />
      </View>
    </Animated.View>
  );
}
