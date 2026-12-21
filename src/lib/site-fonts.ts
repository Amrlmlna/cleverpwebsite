import { Inter, Plus_Jakarta_Sans } from "next/font/google";
const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: "800", variable: "--display" });
const inter = Inter({ subsets: ["latin"], variable: "--body" });
export const siteFonts = inter.variable + " " + display.variable;
