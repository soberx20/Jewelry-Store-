import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: '--font-playfair',
    display: 'swap',
});

const lato = Lato({
    weight: ['400', '700'],
    subsets: ["latin"],
    variable: '--font-lato',
    display: 'swap',
});

export const metadata: Metadata = {
    title: "NAINA JEWELLERY | Regal Heritage",
    description: "Exquisite Antique & Cultural Jewellery for the Modern Bride.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${playfair.variable} ${lato.variable} bg-ivory`}>{children}</body>
        </html>
    );
}
