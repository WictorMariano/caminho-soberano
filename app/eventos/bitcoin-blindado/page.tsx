import type { Metadata } from "next";

import { BitcoinBlindadoEventPage } from "@/components/event-bitcoin-blindado/BitcoinBlindadoEventPage";
import { blindadoEventMeta } from "@/lib/event-bitcoin-blindado";

export const metadata: Metadata = {
  title: blindadoEventMeta.title,
  description: `${blindadoEventMeta.headline} ${blindadoEventMeta.subheadline}`,
};

export default function Page() {
  return <BitcoinBlindadoEventPage />;
}
