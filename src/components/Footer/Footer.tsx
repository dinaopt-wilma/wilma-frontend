'use client';
import Image from "next/image";
import "./Footer.css";
import Link from "next/link";
import React from "react";
import {useTheme} from "@/providers/ThemeProvider";

export const Footer: React.FC = () => {
    const {isDark} = useTheme();

    const themedSrc = (src: string) => {
        if (!isDark) return src;
        const parts = src.split(".");
        const ext = parts.pop();
        return `${parts.join(".")}_white.${ext}`;
    };

    return (
            <footer className="footer">
                {/* Left Logos */}
                <div>
                    <a target="_blank" href="https://ec.europa.eu/regional_policy/home_de" rel="noopener noreferrer">
                        <Image
                                src={themedSrc("/images/EU_MWIKE.png")}
                                alt="Gefördert durch EU und Ministerium für Wirtschaft"
                                width={512}
                                height={128}
                        />
                    </a>
                </div>

                {/* Middle Text Section */}
                <div>
                    <div className="footer-text">
                        <a
                                target="_blank"
                                href="https://www.w-hs.de/service/impressum/"
                        >
                            Impressum
                        </a>
                        <a
                                target="_blank"
                                href="https://www.w-hs.de/service/impressum/datenschutzerklaerung/"
                        >
                            Datenschutzerklärung
                        </a>
                        <Link href="/disclaimer">Disclaimer</Link>
                        <Link href="/contact">Kontakt</Link>
                    </div>
                    <p style={{marginBottom: 0}}>&copy; Westfälische Hochschule Gelsenkirchen Bocholt Recklinghausen</p>
                </div>

                {/* Right Logos */}
                <div style={{paddingRight: "10px"}}>
                    <a target="_blank"
                       href="https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/"
                    >
                        <Image
                                src={themedSrc("/images/Logo_DiNaOpt4KMU_RGB.png")}
                                alt="DiNaOpt4KMU"
                                width={160}
                                height={90}
                        />
                    </a>
                    <a target="_blank" href="https://www.w-hs.de/">
                        <Image
                                src={themedSrc("/images/whs_logo.png")}
                                alt="w-hs logo"
                                width={200}
                                height={100}
                        />
                    </a>
                </div>
            </footer>
    );
};