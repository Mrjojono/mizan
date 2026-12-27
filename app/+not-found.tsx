import { Redirect } from "expo-router";

/** Un lien vers un écran qui n'existe pas ou plus ramène à l'entrée. */
export default function NotFound() {
  return <Redirect href="/" />;
}
