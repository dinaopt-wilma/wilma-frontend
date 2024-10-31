import Image from "next/image";
import "./Footer.css";
import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="footer justify-between items-center py-10 mb-4">
            <div className="flex">
                <a target="_blank" href="https://ec.europa.eu/regional_policy/home_de">
                    <Image
                        src="/images/Kofinanziert_EU_Logo.png"
                        alt="Logo EU"
                        width={256}
                        height={128}
                        style={{ marginLeft: "20px" }}
                    />
                </a>

                <a target="_blank" href="https://wirtschaft.nrw/">
                    <Image
                        src="/images/Ministeriumn_für_Wirtschaft.png"
                        alt="Logo NRW"
                        width={256}
                        height={128}
                        style={{ marginLeft: "20px", marginTop: "5px" }}
                    />
                </a>
            </div>

            <div className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2">
                <div className="flex space-x-4">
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
                <p className="text-center mt-2 text-sm">
                    &copy; Westfälische Hochschule Gelsenkirchen Bocholt Recklinghausen
                </p>
            </div>

            <div className="flex items-center">
                <a target="_blank" href="https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/">
                    <Image
                        src={"/images/Logo_DiNaOpt4KMU_RGB.png"}
                        alt={"DiNaOpt4KMU"}
                        width={180}
                        height={0}
                        style={{ marginRight: "20px", marginBottom: "0px" }}
                    />
                </a>

                <div className="flex flex-col items-center">
                    <a target="_blank" href="https://www.w-hs.de/">
                        <Image
                            src="/images/whs_logo.png"
                            alt="w-hs logo"
                            width={200}
                            height={0}
                            style={{ marginRight: "20px" }}
                        />
                    </a>
                </div>
            </div>
        </footer>
    );
};
