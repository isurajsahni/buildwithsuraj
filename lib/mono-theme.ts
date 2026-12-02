import type { ThemeRegistration } from "shiki";

/** A light, strictly greyscale syntax theme: emphasis comes from weight and tone, never hue. */
export const monoTheme: ThemeRegistration = {
  name: "mono-light",
  type: "light",
  colors: {
    "editor.background": "#f6f6f4",
    "editor.foreground": "#1f1f1d",
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#7a7a75", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.control"], settings: { foreground: "#000000", fontStyle: "bold" } },
    { scope: ["string", "string.quoted", "string.template"], settings: { foreground: "#55554f" } },
    { scope: ["constant.numeric", "constant.language", "constant.character"], settings: { foreground: "#3a3a36" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#000000" } },
    { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class"], settings: { foreground: "#2a2a27", fontStyle: "italic" } },
    { scope: ["variable", "variable.other", "meta.object-literal.key"], settings: { foreground: "#1f1f1d" } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#6b6b66" } },
    { scope: ["entity.name.tag", "entity.other.attribute-name"], settings: { foreground: "#3a3a36" } },
  ],
};
