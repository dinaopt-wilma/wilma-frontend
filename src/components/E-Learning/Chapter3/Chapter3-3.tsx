import Image from "next/image";

export default function Chapter3_3() {
    return (
            <div className="e-learning-chapter-container e-learning-chapter-container-row">
                <div>
                    <ul className="e-learning-list">
                        <li>Bewertung der zuvor formulierten Auswirkungen</li>
                        <li>
                            Bewertung, ob die Auswirkung positiv oder negativ ist, tatsächlich besteht oder potenziell
                            entstehen kann sowie weitere Bewertungskriterien
                        </li>
                    </ul>
                </div>
                <div className="e-learning-right-container">
                    <div>Inside-Out (Auswirkungen)</div>
                    <Image
                            src={"/images/e-learning/inside-out.svg"}
                            alt={"inside-out"}
                            width={500}
                            height={500}
                    />
                </div>
            </div>
    );
}