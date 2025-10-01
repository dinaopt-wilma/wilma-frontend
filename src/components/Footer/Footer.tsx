import Image from "next/image";
import "./Footer.css";
import Link from "next/link";
import React from "react";

export const Footer: React.FC = () => {
    return (
            <>
                <footer className="footer">
                    {/* Top Logos */}
                    <div>
                        <a target="_blank" href="https://ec.europa.eu/regional_policy/home_de">
                            <Image
                                    src="/images/EU_MWIKE.png"
                                    alt="Gefördert durch EU und Ministerium für Wirtschaft"
                                    width={512}
                                    height={128}/>
                        </a>
                    </div>

                    {/* Middle Text Section */}
                    <div>
                        <div className={"footer-text"}>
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
                            <Link href="/disclaimer">
                                Disclaimer
                            </Link>
                            <Link href="/contact">
                                Kontakt
                            </Link>
                        </div>
                        <p>
                            &copy; Westfälische Hochschule Gelsenkirchen Bocholt Recklinghausen
                        </p>
                    </div>

                    {/* Bottom Logos */}
                    <div>
                        <a target="_blank"
                           href="https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/">
                            <Image
                                    src="/images/Logo_DiNaOpt4KMU_RGB.png"
                                    alt="DiNaOpt4KMU"
                                    width={160}
                                    height={90}
                            />
                        </a>
                        <a target="_blank" href="https://www.w-hs.de/">
                            <Image
                                    src="/images/whs_logo.png"
                                    alt="w-hs logo"
                                    width={200}
                                    height={100}
                            />
                        </a>
                    </div>
                </footer>
            </>
    );
};