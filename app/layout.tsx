import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevFolio — Showcase Your Tech Projects Professionally",
  description: "A portfolio builder for developers and engineers. Showcase personal tech projects with technical depth, markdown writeups, and customizable themes.",
  openGraph: {
    title: "DevFolio — Showcase Your Tech Projects Professionally",
    description: "Portfolio builder for developers, engineers, and tech hobbyists. Stand out with technical depth.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="06f47c56-efba-4227-becd-354f7f302bf2"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
