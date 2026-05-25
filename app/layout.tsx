import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Metrics Anomaly Alerter",
  description: "Alert when startup metrics behave unusually. Monitor key metrics and get real-time alerts when patterns deviate from normal behavior."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f01af9b9-1c2f-4cd7-8e84-6b1b65505962"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
