import "./globals.css";
import { Ubuntu } from "next/font/google";
import Providers from "@/providers";
import GlobalToast from "@/components/GlobalToast";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata = {
  title: "Chatly",
  description: "Chat, explore rooms, and connect with others seamlessly.",
  keywords: ["Chatly", "chat app", "messaging platform", "404", "error page"],
  icons: {
    icon: [
      { url: '/favicons/favicon.svg', type: 'image/svg+xml' },
      { url: '/dialog-logo.png', type: 'image/png', sizes: '32x32' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={ubuntu.className}>
        <Providers>
          {children}
          <GlobalToast />
        </Providers>
      </body>
    </html>
  );
}
