import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata = { title: "MEep", description: "Learning for Malawian secondary students" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-900 antialiased">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
