import ELearningTable from "@/components/E-Learning/ELearningTable";
import {useColors} from "@/providers/ColorProvider";
import {getVSMEBaseKeyTopicsTableData} from "@/components/E-Learning/Chapter2/keyTopicsTableData";

export default function Chapter2_4() {

    const {green, blue, red, gray} = useColors();

    const keyTopicsTableData = getVSMEBaseKeyTopicsTableData(green, blue, red, gray);

    return (
            <div className="e-learning-chapter-container">
                <ELearningTable
                        columns={keyTopicsTableData}
                        sideLabel={{text: "Basismodule", color: gray}}
                />
            </div>
    );
}