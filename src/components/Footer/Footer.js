import Image from "next/image";
import './Footer.css'
import Link from "next/link";

export const Footer = () => {
    return (
        <div className="footer flex justify-between items-center py-10">

            <a href="https://ec.europa.eu/regional_policy/home_de">
                <Image
                    src="/images/Kofinanziert_EU_Logo.png"
                    alt="Logo zu Seite XY"
                    width={256}
                    height={128}
                    style={{marginLeft: "20px"}}
                    className="mr-4"
                />
            </a>
            <div className="absolute left-1/2 transform -translate-x-1/2 flex space-x-4">
                <a href="https://www.w-hs.de/service/impressum/" className="hover:underline">Impressum</a>
                <a href="https://www.w-hs.de/service/impressum/datenschutzerklaerung/"
                   className="hover:underline">Datenschutzerklärung</a>
                <Link href="/about" className="hover:underline">About</Link>
            </div>

            <div className="flex flex-col items-center mr-5">
                <a href="https://www.w-hs.de/">
                    <Image
                        src="/images/whs_logo.png"
                        alt="w-hs logo"
                        width={230}
                        height={64}
                        className="mb-4"
                    />
                </a>
                <p className="text-center">&copy; Westfälische Hochschule Gelsenkirchen Bocholt Recklinghausen</p>
            </div>
        </div>
    )
}