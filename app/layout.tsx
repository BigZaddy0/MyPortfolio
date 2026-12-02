import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Esan Tolulope Stephen | IT Support & Digital Technology", description: "Portfolio of Esan Tolulope Stephen — IT Support Specialist, Website & System Administrator, and Digital Creative based in Nigeria." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
