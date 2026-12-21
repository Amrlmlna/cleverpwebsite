import type { TermsBlock, TermsLocale } from "./terms-data";
export type ReaderBlock = TermsBlock | { type: "callout"; title: string; text: string };
export interface ReaderDocument {
  locale: TermsLocale;
  pageTitle: string;
  versionLine: string;
  sectionWord: string;
  intro?: string;
  bindingNotice?: string;
  sections: { id: string; number: number; title: string; label: string; blocks: ReaderBlock[] }[];
}
