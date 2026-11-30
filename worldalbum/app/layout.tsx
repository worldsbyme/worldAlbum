import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorldAlbum | One World. Millions of Stories.",
  description: "A shared global album for the people and moments that connect us."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
