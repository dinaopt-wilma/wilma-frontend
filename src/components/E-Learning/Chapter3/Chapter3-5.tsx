import Image from "next/image";

export default function Chapter3_5() {
    return (
            <div className="e-learning-chapter-container">
                <Image
                        src={"/images/e-learning/financial-materiality.svg"}
                        alt={"Bewertungsschema finanzielle Wesentlichkeit"}
                        width={2000}
                        height={2000}
                />
            </div>
    );
}