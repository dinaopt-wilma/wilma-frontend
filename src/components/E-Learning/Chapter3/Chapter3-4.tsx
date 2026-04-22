import Image from "next/image";

export default function Chapter3_4() {
    return (
            <div className="e-learning-chapter-container e-learning-chapter-container-row">
                <div>
                    <ul className="e-learning-list">
                        <li>Bewertung der zuvor formulierten Risiken und Chancen</li>
                        <li>
                            Bewertung des potenziellen Ausmaß sowie der Eintrittswahrscheinlichkeit
                        </li>
                    </ul>
                </div>
                <div className="e-learning-right-container">
                    <div>Outside-In (Risiken und Chancen)</div>
                    <Image
                            src={"/images/e-learning/outside-in.svg"}
                            alt={"outside-in"}
                            width={500}
                            height={500}
                    />
                </div>
            </div>
    );
}