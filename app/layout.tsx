import type { Metadata } from "next";
import Footer from "@/components/footer-temp";
// Si l'import avec @/ affiche une erreur de chemin, remplacez la ligne ci-dessus par :
// import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "WB MINING SERVICES SARL",
  description: "Votre partenaire de confiance dans le secteur minier et industriel",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <div style={{ flex: 1 }}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}