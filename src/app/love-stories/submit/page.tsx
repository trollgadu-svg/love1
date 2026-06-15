import { permanentRedirect } from "next/navigation";

export default function SubmitStoryRedirect() {
  permanentRedirect("/share-your-story");
}