import { FormScreen } from "@/components/ui/FormScreen";
import { Skeleton } from "@/components/ui/Skeleton";

/** Tant que la liste charge, on ne dit pas que l'objectif n'existe pas. */
export const MissingGoal = ({ loading }: { loading: boolean }) =>
  loading ? (
    <FormScreen title="Votre objectif" footer={null}>
      <Skeleton band rows={0} />
    </FormScreen>
  ) : (
    <FormScreen title="Objectif introuvable" subtitle="Il a peut-être été supprimé. Revenez à la liste." footer={null} />
  );
