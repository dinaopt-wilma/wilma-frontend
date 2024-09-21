import Image from "next/image";
import './Footer.css'

export const Footer = () => {
    return (
        <div className={"footer"}>
            <p className="ml-10 mb-10"><a href="https://www.w-hs.de/"> &copy; Westfälische Hochschule Gelsenkirchen Bocholt
                Recklinghausen </a></p>
            <p className="ml-10 mb-10"> <a href="https://www.w-hs.de/service/impressum/">Impressum</a></p>
            <p className="ml-10 mb-10"> <a href="https://www.w-hs.de/service/impressum/datenschutzerklaerung/">Datenschutzerklärung</a></p>
            <a href="https://www.w-hs.de/">
            <Image
                src={"/images/whs_logo.png"}
                alt={"w-hs logo"}
                className="mr-10 mb-10"
                width={230}
                height={64}
            /></a>
        </div>
    )
}