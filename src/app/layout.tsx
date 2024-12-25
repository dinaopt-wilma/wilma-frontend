import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import {KeycloakProvider} from "@/auth/KeycloakProvider";
import React from "react";
import LexChat from "@/components/LexChat/LexChat";

const inter = Inter({subsets: ["latin"]});

export const metadata: Metadata = {
    title: "Wilma",
    description: "Wesentlichkeitsanalyse mit Wilma"
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
            <html lang="en">
            <body className={inter.className}>
            <KeycloakProvider>
                <LexChat />
                {children}
            </KeycloakProvider>
            </body>
            </html>
    );
}
