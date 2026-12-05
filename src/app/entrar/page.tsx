import type { Metadata } from "next";
import { AccountView } from "@/components/AccountView";

export const metadata: Metadata = { title: "Entrar", robots: { index: false } };

export default function EntrarPage() {
  return (
    <div className="wrap page account-page">
      <AccountView />
    </div>
  );
}
