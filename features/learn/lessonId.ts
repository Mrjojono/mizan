/** Les anciens liens s'écrivaient « parcours_leçon ». Les notifications déjà reçues en contiennent encore. */
export const lessonIdFrom = (id = "") => id.split("_").pop() ?? id;
