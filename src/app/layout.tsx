import type {Metadata} from "next";
import React from "react";
import {Inter} from "next/font/google";
import {KeycloakProvider} from "@/providers/KeycloakProvider";
import "normalize.css/normalize.css";
import "./globals.css";
import ThemeSwitch from "@/components/ThemeSwitch/ThemeSwitch";
import {ThemeProvider} from "@/providers/ThemeProvider";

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
                <ThemeProvider>
                    <div className={"theme-switch-wrapper"}>
                        <ThemeSwitch/>
                    </div>
                    {children}
                </ThemeProvider>
            </KeycloakProvider>
            </body>
            </html>
    );
}
