import Image from "next/image";
import "@/components/E-Learning/Chapter1/Chapter1-1.css";

export default function Chapter1_1() {
    return (
            <div className="e-learning-chapter-container e-learning-chapter-container-row">
                <div className="e-learning-col-left">
                    <ul className="e-learning-list">
                        <li>Hilft Unternehmen zu erkennen, welche Nachhaltigkeitsthemen am relevantesten sind</li>
                        <li>Ist ein Kernelement der Nachhaltigkeitsberichterstattung</li>
                        <li>
                            Fokus auf
                            <span className="color-green"><b>E</b></span>
                            <span className="color-red"><b>S</b></span>
                            <span className="color-blue"><b>G</b></span>
                            -Themen:
                            <ul className="e-learning-list">
                                <li className="color-green">
                                    <span><b>Environment</b></span> - Umwelt
                                </li>
                                <li className="color-red">
                                    <span><b>Social</b></span> - Soziales
                                </li>
                                <li className="color-blue">
                                    <span><b>Governance</b></span> - Unternehmensführung
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div className="e-learning-col-right">
                    <Image
                            src="/images/e-learning/1-1-funnel.svg"
                            alt="ESG Funnel"
                            width={500}
                            height={500}
                            className="chapter1-funnel-image"
                    />
                    <p className="chapter1-image-caption">
                        Wesentliche Themen für <b>„MEIN“</b> Unternehmen
                    </p>
                </div>
            </div>
    )
}