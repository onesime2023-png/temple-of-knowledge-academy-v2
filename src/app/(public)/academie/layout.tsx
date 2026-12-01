import type { ReactNode } from "react";
import Header from "@/components/public/header";
import { LanguageProvider } from "@/components/public/language-provider";

export default function AcademieLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <Header />
      {children}
    </LanguageProvider>
  );
}
