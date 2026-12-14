import Script from "next/script";
import "./globals.css";

const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const ga = process.env.NEXT_PUBLIC_GA4_ID;

export const metadata = {
  metadataBase: new URL(site),
  title: "Lattice Digital – Web Development Agency",
  description: "Business websites, landing pages, Shopify stores and website care plans.",
  verification: { google: process.env.NEXT_PUBLIC_GSC_TOKEN },
  openGraph: { title: "Lattice Digital", description: "Websites built to bring in customers.", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        {ga && (<>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}');`}</Script>
        </>)}
      </body>
    </html>
  );
}
