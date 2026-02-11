"use client"
import {Footer} from "@/components/Footer/Footer";
import "@/app/introduction/styles.css";
import {Header} from "@/components/Header/Header";
import Roadmap from "@/components/Roadmap/Roadmap";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";
import IntroductionDetails from "@/components/IntroductionDetails/IntroductionDetails";
import FAQ from "@/components/FAQ/FAQ";

export default function Introduction() {

    const tabItems: TabItem[] = [
        {
            label: "Einführung",
            item: <IntroductionDetails/>
        },
        {
            label: "Roadmap",
            item: <Roadmap/>
        },
        {
            label: "FAQ",
            item: <FAQ/>
        }
    ]

    return (
            <div className="introduction-page">
                <Header simple/>

                <div className="introduction-page-container">
                    <TabMenu tabs={tabItems}/>
                </div>

                <Footer/>
            </div>
    )
}