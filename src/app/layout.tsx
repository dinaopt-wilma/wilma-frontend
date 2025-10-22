import type {Metadata} from "next";
import React from "react";
import {Inter} from "next/font/google";
import {KeycloakProvider} from "@/auth/KeycloakProvider";
import "normalize.css/normalize.css";
import "./globals.css";
import ThemeSwitch from "@/components/ThemeSwitch/ThemeSwitch";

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
                <div className={"theme-switch-wrapper"}>
                    <ThemeSwitch/>
                </div>
                {children}
            </KeycloakProvider>
            </body>
            </html>
    );
}
