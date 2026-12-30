import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Yeseva_One } from "next/font/google";
import { marca } from "@/lib/devocional/config";
import "./devocional.css";

// Atkinson Hyperlegible foi desenhada para quem tem baixa visão.
const corpo = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--fonte-corpo" });
const titulo = Yeseva_One({ subsets: ["latin"], weight: "400", variable: "--fonte-titulo" });

const descricao = "Devocional diário com letras grandes: oração, passagem bíblica explicada, histórias da Bíblia e leitura em voz alta.";

const site = process.env.NEXT_PUBLIC_DEVOCIONAL_SITE;

export const metadata: Metadata = {
  // Na Vercel o endereço é descoberto sozinho; em outra hospedagem, use a variável.
  ...(site && { metadataBase: new URL(site) }),
  title: { default: `${marca.nome}: devocional diário`, template: `%s | ${marca.nome}` },
  description: descricao,
  applicationName: marca.nome,
  manifest: "/devocional.webmanifest",
  appleWebApp: { capable: true, title: marca.nome, statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/devocional/icone-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/devocional/icone-180.png", sizes: "180x180" }],
  },
};

// O zoom com os dedos continua liberado de propósito.
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#17498f" };

export default function DevocionalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`bdf ${corpo.variable} ${titulo.variable}`} suppressHydrationWarning>
      {/* Aplica o tamanho de letra escolhido antes da primeira pintura. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var e=JSON.parse(localStorage.getItem("bdf:escala"));if(e>=1&&e<=1.5)document.currentScript.parentElement.style.setProperty("--escala",e)}catch(_){}`,
        }}
      />
      {children}
    </div>
  );
}
