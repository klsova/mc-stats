import type { Metadata } from "next";
import "./globals.css";

const serverName = process.env.NEXT_PUBLIC_SERVER_NAME || "MC Server";

export const metadata: Metadata = {
  title: `${serverName} — Stats`,
  description: `Player statistics and leaderboards for ${serverName}`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anybody:wght@400;600;800;900&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <div className="noise-overlay relative">{children}</div>
      </body>
    </html>
  );
}
