import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Blog",
  description: "A personal blog powered by Notion",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className="bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-5">
            <a href="/" className="text-lg font-semibold tracking-tight">
              My Blog
            </a>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
