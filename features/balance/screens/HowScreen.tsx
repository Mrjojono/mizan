import { FormScreen } from "@/components/ui/FormScreen";
import { ListRow } from "@/components/ui/ListRow";
import { useScore } from "@/queries/useScore";
import { PART_ICONS } from "../components/partIcons";
import { PARTS, pointsOf, type PartId } from "../score";

/** Ce qui entre dans le score, sans jargon. */
export function HowScreen() {
  const { data } = useScore();
  return (
    <FormScreen
      title="Votre score pèse quatre choses"
      subtitle="Chacune rapporte des points. Ensemble, elles font 100."
      footer={null}
    >
      {(Object.keys(PARTS) as PartId[]).map((id) => {
        const Icon = PART_ICONS[id];
        const component = data?.components[id];
        return (
          <ListRow
            key={id}
            icon={(p) => <Icon {...p} />}
            title={PARTS[id].name}
            text={PARTS[id].about}
            value={component ? `${Math.round(pointsOf(component).max)} points` : undefined}
          />
        );
      })}
    </FormScreen>
  );
}
