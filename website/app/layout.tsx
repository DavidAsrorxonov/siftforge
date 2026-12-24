import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

export { metadata } from "./metadata";

// Restore a saved preference before the browser paints the dark default.
const restoreTheme = `try {
  if (localStorage.getItem('siftforge-theme') === 'light')
    document.documentElement.dataset.theme = 'light'
} catch {}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
