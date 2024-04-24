import Image from "next/image";
import './Footer.css'

export const Footer = () => {
    return (
        <div className={"footer"}>
            <p className="ml-10 mb-10">&copy; Westfälische Hochschule Gelsenkirchen Bocholt
                Recklinghausen</p>
            <Image
                src={"/images/whs_logo.png"}
                alt={"w-hs logo"}
                className="mr-10 mb-10"
                width={230}
                height={64}
            />
        </div>
    )
}