import Image from "next/image";
import "./Footer.css";
import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="footer flex flex-col items-center gap-y-4 mb-4 px-4">
            {/* Top Logos */}
            <div className="flex justify-start items-center w-full max-w-full gap-4 sm:gap-6 flex-wrap">
                <a target="_blank" href="https://ec.europa.eu/regional_policy/home_de">
                    <Image
                        src="/images/Kofinanziert_EU_Logo.png"
                        alt="Logo EU"
                        width={256}
                        height={128}
                        className="w-36 sm:w-44 md:w-52 lg:w-60 xl:w-68 2xl:w-80"
                    />
                </a>
                <a target="_blank" href="https://wirtschaft.nrw/">
                    <Image
                        src="/images/Ministeriumn_für_Wirtschaft.png"
                        alt="Logo NRW"
                        width={256}
                        height={128}
                        className="w-36 sm:w-44 md:w-52 lg:w-60 xl:w-68 2xl:w-80"
                    />
                </a>
            </div>

            {/* Middle Text Section */}
            <div className="flex flex-col items-center w-full max-w-full space-y-2 text-center">
                <div
                    className="flex flex-wrap justify-center space-x-2 sm:space-x-4 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                    <a
                        target="_blank"
                        href="https://www.w-hs.de/service/impressum/"
                        className="hover:underline whitespace-nowrap"
                    >
                        Impressum
                    </a>
                    <a
                        target="_blank"
                        href="https://www.w-hs.de/service/impressum/datenschutzerklaerung/"
                        className="hover:underline whitespace-nowrap"
                    >
                        Datenschutzerklärung
                    </a>
                    <Link href="/disclaimer" className="hover:underline whitespace-nowrap">
                        Disclaimer
                    </Link>
                    <Link href="/contact" className="hover:underline">
                        Kontakt
                    </Link>
                </div>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl">
                    &copy; Westfälische Hochschule Gelsenkirchen Bocholt Recklinghausen
                </p>
            </div>

            {/* Bottom Logos */}
            <div className="flex justify-end items-center w-full max-w-full gap-4 sm:gap-6 flex-wrap">
                <a target="_blank" href="https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/">
                    <Image
                        src="/images/Logo_DiNaOpt4KMU_RGB.png"
                        alt="DiNaOpt4KMU"
                        width={160}
                        height={90}
                        className="w-24 sm:w-32 md:w-40 lg:w-48 xl:w-56 2xl:w-64"
                    />
                </a>
                <a target="_blank" href="https://www.w-hs.de/">
                    <Image
                        src="/images/whs_logo.png"
                        alt="w-hs logo"
                        width={200}
                        height={100}
                        className="w-24 sm:w-32 md:w-40 lg:w-48 xl:w-56 2xl:w-64"
                    />
                </a>
            </div>
        </footer>


    );
};
