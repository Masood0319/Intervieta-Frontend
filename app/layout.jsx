import { Providers } from "@/app/providers";

import "./globals.css";

export const metadata = {
  title: "IntervieTA | AI Interview Simulation",
  description:
    "IntervieTA helps students, job seekers, and professionals practice realistic HR and technical interviews with AI-driven feedback.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
