import type {Metadata} from "next";
import React from "react";
import {Inter} from "next/font/google";
import {KeycloakProvider} from "@/providers/KeycloakProvider";
import "normalize.css/normalize.css";
import "./globals.css";
import ThemeSwitch from "@/components/ThemeSwitch/ThemeSwitch";
import {ThemeProvider} from "@/providers/ThemeProvider";
import {TopicContextProvider} from "@/providers/TopicContextProvider";
import {ColorProvider} from "@/providers/ColorProvider";
import {ToastProvider} from "@/providers/ToastProvider";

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
            <body className={inter.className} suppressHydrationWarning>
            <script dangerouslySetInnerHTML={{
                __html: `<!--     ⣀⣠⣤⣤⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣤⣤⣤⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⢀⣴⠟⠉⠀⠀⠀⠈⠙⢦⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⣀⣤⣤⣀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⡾⠛⠁⠀⠀⠈⠙⠳⣄⠀⠀⠀⠀⠀⠀
                            ⠀⢠⡟⠁⠀⠀⠀⠀⠀⠀⠀⠀⠙⠲⠤⣤⣤⠤⠶⠖⠛⠋⠉⠀⠀⠀⠀⠀⠈⠉⠛⠛⠲⠦⢤⣤⣤⡴⠿⠋⠀⠀⠀⠀⠀⠀⠀⠀⠙⣷⡀⠀⠀⠀⠀
                            ⢠⣿⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠸⣧⠀⠀⠀⠀
                            ⣼⡇⠀⢠⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⠀⠀⢿⡇⠀⠀⠀
                            ⣿⡇⢠⠟⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⢧⡀⢸⡇⡆⠀⠀
                            ⠹⣧⡏⣰⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣴⣿⣿⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀⠀⠐⢶⡾⣷⡿⠃⠁⠀⠀
                            ⠀⠹⣿⡟⠀⠀⠀⠀⠀⢸⠆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣿⢁⣿⣿⣿⣷⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢿⡀⠀⠀⠀⠀⢸⣧⡿⠀⠀⠀⠀⠀
                            ⠀⠀⢹⡇⠀⠀⠀⠀⢠⡟⠀⠀⠀⠀⠀⣰⣤⡄⠀⠀⠀⣿⡿⣿⣿⣿⣿⣿⡄⠀⠀⠀⣴⣦⡀⠀⠀⠀⠀⠀⠀⠈⣷⠀⠀⠀⠀⢨⡿⠁⠀⠀⠀⠀⠀
                            ⠀⠀⠀⢻⣄⠀⠀⢀⣿⠃⠀⠀⠀⠀⠘⣿⣿⠇⠀⠀⠀⣿⣿⣿⣿⣿⣿⣿⡇⠀⠀⠀⢿⣿⠏⠀⠀⠀⠀⠀⠀⠀⢹⣇⠀⠀⢀⡼⠃⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠙⠛⠶⢾⠇⠀⠀⠀⠀⠀⠀⠀⠁⠀⠀⠀⠀⣿⣿⣿⣿⣿⣿⣿⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢿⡶⠶⠋⠁⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠘⠿⣿⣿⣿⣿⠟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⢿⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⣆⣀⣠⣶⣄⣀⣰⡟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠘⢿⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠉⠁⠈⠉⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⠟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠻⣷⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⠾⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⢷⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣶⠟⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡿⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⠶⠶⣦⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⢿⣷⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣾⠁⠀⠀⠀⢀⣤⠶⢤⣄⡀⣼⠁⢀⣴⠏⠀⠀⠀⠀⢀⡀⠀⠀⠀⠀⠀⢿⣻⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⡟⠀⠀⠀⠀⠸⣷⣀⣀⣈⣿⣿⠶⠋⠁⠀⠀⠀⠀⠀⢸⣿⠀⠀⠀⠀⠀⠘⣷⠻⣦⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⡇⠀⠀⠀⠀⠀⠈⣭⠉⠀⠀⠘⣧⠀⠀⠀⠀⠀⠀⠀⣼⡏⠀⠀⠀⠀⠀⠀⣿⡀⢹⣧⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⣼⡟⠀⠀⠀⠀⠹⣦⠀⠀⠀⠀⣠⣾⠋⠀⠀⠀⠀⠀⠀⠀⢸⡇⠀⢻⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣿⠀⠀⠀⠀⠀⠀⣿⠁⠀⠀⠀⠀⠀⢹⣆⣠⡴⠞⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⡇⠀⠈⣿⣤⣤⣄⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⣠⣀⡀⢸⡏⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⢀⠀⣴⡿⠋⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣴⡟⠀⠀⠀⢸⣧⠈⣿⡆⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⣴⠟⠁⠀⠉⢻⡇⠀⠀⠀⠀⠀⠀⣿⠀⣠⡷⠶⢦⣿⡧⠖⠒⠀⠀⠀⠀⠀⠀⠀⢀⣠⣴⠟⠋⠀⠀⠀⠀⠀⢿⡇⠘⠛⣿⡄⠀⠀⠀⠀
                            ⠀⠀⠀⠀⢸⡏⠀⠀⠀⠀⢸⡇⠀⠀⠀⠀⠀⠀⣿⣼⠋⠀⠀⠀⠙⢿⣶⡚⠃⠀⣀⣤⣤⡴⠞⠛⠁⠀⠀⠀⠀⠀⠀⠀⠀⠸⣷⠀⢠⡿⠃⠀⠀⠀⠀
                            ⠀⠀⠀⠀⣾⡇⠀⠀⠀⠀⢸⡇⠀⠀⠀⠀⠀⠀⣿⡿⠀⠀⠀⠀⠀⠀⢿⡉⠛⠛⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢻⡇⢸⡇⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀⢸⣧⠀⠀⠀⠀⠀⠀⣿⡇⠀⠀⠀⠀⠀⠀⠈⠷⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⣷⠟⠁⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⢸⣧⠀⠀⠀⠀⢸⣿⠀⠀⠀⠀⠀⢰⣿⣇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣰⡿⠃⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠹⣧⠀⠀⠀⠀⣿⡀⠀⠀⠀⠀⣸⠏⣿⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⡾⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠙⢷⣄⣀⠀⢹⣯⣿⠀⣶⣤⣿⣤⣼⣿⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣀⣤⣴⡶⠞⠛⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
                            ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠉⠉⠙⠛⠒⠛⠋⠁⠀⠀⠈⠛⠓⠶⠤⠤⠤⠤⠤⠶⠖⠒⠛⠛⠛⠉⠉⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀                              
                Good luck with this code.
                You'll need it.⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀
            `}}/>
            <ToastProvider>
                <KeycloakProvider>
                    <ThemeProvider>
                        <TopicContextProvider>
                            <ColorProvider>
                                <div className={"theme-switch-wrapper"}>
                                    <ThemeSwitch/>
                                </div>
                                {children}
                            </ColorProvider>
                        </TopicContextProvider>
                    </ThemeProvider>
                </KeycloakProvider>
            </ToastProvider>
            </body>
            </html>
    );
}
