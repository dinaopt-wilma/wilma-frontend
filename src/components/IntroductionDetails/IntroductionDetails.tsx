import ExpandableParagraph from "@/components/ExpandableParagraph/ExpandableParagraph";
import "@/components/IntroductionDetails/IntroductionDetails.css"
import {steps} from "@/components/IntroductionDetails/IntroductionData";

export default function IntroductionDetails() {
    return (
            <div className="introduction-container">
                {
                    steps.map((step) => {
                        return (
                                <div key={step.name}>
                                    <h2>{step.name}</h2>
                                    <ExpandableParagraph>
                                        {step.description}
                                    </ExpandableParagraph>
                                </div>
                        )
                    })
                }
            </div>
    )
}