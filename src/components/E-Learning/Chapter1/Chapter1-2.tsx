import "@/components/E-Learning/Chapter1/Chapter1-2.css"
import Image from "next/image";

export default function Chapter1_2() {

    return (
            <div className="e-learning-chapter-container e-learning-chapter-container-col">
                <ul className="e-learning-list">
                    <li>
                        Kombination von zwei gleichwertigen Perspektiven, deswegen auch doppelte
                        Wesentlichkeitsanalyse
                    </li>
                </ul>


                <div className="chapter1-2-grid">
                    <div className="chapter1-2-grid-col">
                        <Image
                                src={"/images/e-learning/inside-out.svg"}
                                alt={"inside-out"}
                                width={500}
                                height={500}
                        />
                        <p>
                            <b>Perspektive „Inside-Out":</b> Welche Auswirkungen hat das Unternehmen auf Umwelt,
                            Menschen und Gesellschaft?
                        </p>
                    </div>

                    <div className="chapter1-2-image">
                        <Image
                                src="/images/e-learning/nachhaltig.png"
                                alt="Kreislaufwirtschaft"
                                width={200}
                                height={200}
                        />
                    </div>

                    <div className="chapter1-2-grid-col">
                        <Image
                                src={"/images/e-learning/outside-in.svg"}
                                alt={"inside-out"}
                                width={500}
                                height={500}
                        />
                        <p>
                            <b>Perspektive „Outside-In":</b> Welche finanziellen Auswirkungen haben
                            Nachhaltigkeitsthemen auf das Unternehmen (Chancen und Risiken)?
                        </p>
                    </div>
                </div>

            </div>
    )
}