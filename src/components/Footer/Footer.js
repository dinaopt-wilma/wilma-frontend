import Image from "next/image";
import "./Footer.css";
import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="footer flex flex-col items-center py-10 mb-4">
            <div className="flex justify-center items-center gap-8 flex-wrap max-w-screen-xl">
                <a target="_blank" href="https://ec.europa.eu/regional_policy/home_de">
                    <Image
                        src="/images/Kofinanziert_EU_Logo.png"
                        alt="Logo EU"
                        width={256}
                        height={128}
                        className="w-32 sm:w-40 md:w-48 lg:w-56 xl:w-72 2xl:w-80"
                    />
                </a>

                <a target="_blank" href="https://wirtschaft.nrw/">
                    <Image
                        src="/images/Ministeriumn_für_Wirtschaft.png"
                        alt="Logo NRW"
                        width={256}
                        height={128}
                        className="w-32 sm:w-40 md:w-48 lg:w-56 xl:w-72 2xl:w-80"
                    />
                </a>
            </div>

            <div className="flex flex-col items-center space-y-2 mt-4 text-center">
                <div className="flex space-x-4 text-sm sm:text-base lg:text-lg xl:text-xl">
                    <a target="_blank" href="https://www.w-hs.de/service/impressum/" className="hover:underline">
                        Impressum
                    </a>
                    <a
                        target="_blank"
                        href="https://www.w-hs.de/service/impressum/datenschutzerklaerung/"
                        className="hover:underline"
                    >
                        Datenschutzerklärung
                    </a>
                    <Link href="/disclaimer" className="hover:underline">
                        Disclaimer
                    </Link>
                </div>
                <p className="text-center mt-2 text-xs sm:text-sm lg:text-base xl:text-lg">
                    &copy; Westfälische Hochschule Gelsenkirchen Bocholt Recklinghausen
                </p>
            </div>

            <div className="flex justify-center items-center gap-8 flex-wrap max-w-screen-xl mt-4">
                <a target="_blank" href="https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/">
                    <Image
                        src="/images/Logo_DiNaOpt4KMU_RGB.png"
                        alt="DiNaOpt4KMU"
                        width={160}
                        height={90}
                        className="w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 2xl:w-72"
                    />
                </a>

                <a target="_blank" href="https://www.w-hs.de/">
                    <Image
                        src="/images/whs_logo.png"
                        alt="w-hs logo"
                        width={200}
                        height={100}
                        className="w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 2xl:w-72"
                    />
                </a>
            </div>
        </footer>


    );
};
