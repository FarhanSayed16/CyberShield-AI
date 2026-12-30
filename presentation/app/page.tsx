import { DeckApp } from "@/components/shell/DeckApp";
import { loadDeck } from "@/lib/content/loaders";

export default function HomePage() {
  const deck = loadDeck();
  return <DeckApp meta={deck.meta} chapters={deck.chapters} scenes={deck.scenes} notes={deck.notes} />;
}
