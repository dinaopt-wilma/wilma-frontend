import ELearningTable, {ELearningTableColumn} from "@/components/E-Learning/ELearningTable";
import {useColors} from "@/providers/ColorProvider";
import {getVSMEFullKeyTopicsTableData} from "@/components/E-Learning/Chapter2/keyTopicsTableData";

export default function Chapter2_5() {

    const {green, blue, red, gray} = useColors();

    const keyTopicsTableData = getVSMEFullKeyTopicsTableData(green, blue, red, gray);

    return (
            <div className="e-learning-chapter-container">
                <ELearningTable
                        columns={keyTopicsTableData}
                        sideLabel={{text: "Umfassendes Modul", color: gray}}
                />
            </div>
    );
}