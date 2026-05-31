import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Plus Jakarta Sans — single typeface for headings and body, per the design system.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Invoice & PDF Generator",
  description:
    "A clean, client-side studio for composing invoices and exporting pixel-perfect A4 PDFs. No sign-up, your data never leaves the browser.",
};

// Set the theme before paint to avoid a flash of the wrong color scheme.
// LIGHT is the default when no preference has been stored.
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('invoicely-theme');
    if (stored === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
