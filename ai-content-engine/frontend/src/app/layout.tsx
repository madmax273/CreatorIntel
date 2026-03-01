// import { Metadata } from 'next';
// import { Inter } from 'next/font/google';
import "./globals.css";
import { Providers } from "./providers";

// const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: "AI Creator Dashboard",
  description: "AI-Powered Creator Intelligence Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased dark`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
