import "@/app/(preparation)/layout.css"
import {Footer} from "@/components/Footer/Footer";

export default function PreparationLayout({children}: Readonly<{ children: React.ReactNode; }>) {

    return (
            <div className={"preparation-layout"}>
                {children}
                <Footer/>
            </div>
    )
}