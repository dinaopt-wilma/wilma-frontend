import React, {useEffect, useState} from "react";


export let RatingField = (props: {
    iro: iro,
    rating: rating | undefined,
    updateRating: (rating: rating) => void
}) => {
    let [isRisk, setIsRisk] = useState<boolean | null>(null);
    let [financialImpact, setFinancialImpact] = useState<number | null>(null);
    let [financialProbability, setFinancialProbability] = useState<number | null>(null);

    let [isPositive, setIsPositive] = useState<boolean | null>(null);
    let [isReality, setIsReality] = useState<boolean | null>(null);

    let [impactProbability, setImpactProbability] = useState<number | null>(null);
    let [impactExtent, setImpactExtent] = useState<number | null>(null);
    let [impactScope, setImpactScope] = useState<number | null>(null);

    let [impactSeverity, setImpactSeverity] = useState<number | null>(null);
    let [impactImmutability, setImpactImmutability] = useState<number | null>(null);

    function initState() {
        if (props.rating !== undefined) {

        }
    }

    return (
            <div>
            </div>
    )
}