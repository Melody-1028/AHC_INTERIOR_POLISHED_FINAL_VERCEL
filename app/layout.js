
import "./globals.css";

export const metadata = {
  title: "AHC INTERIOR | Residential Engineering & Construction Support Sydney",
  description:
    "Residential structural engineering, refurbishment support and construction support services across Sydney NSW.",
  keywords: [
    "Structural Engineer Sydney",
    "Residential Structural Engineer",
    "Granny Flat Engineer",
    "House Extension Engineer",
    "Construction Support Sydney",
    "Residential Engineering NSW",
    "Retaining Wall Engineering",
    "Structural Alteration Engineering",
    "Engineering Consultant Sydney",
    "Residential Construction Support"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
