import ELearningTable from "@/components/E-Learning/ELearningTable";
import {getESRSKeyTopicsTableData} from "@/components/E-Learning/Chapter2/keyTopicsTableData";
import {useColors} from "@/providers/ColorProvider";

export default function Chapter2_2() {
    const {green, blue, red} = useColors();
    const keyTopicsTableData = getESRSKeyTopicsTableData(green, blue, red);
    return (
            <div className="e-learning-chapter-container e-learning-chapter-container-row">
                <div className="e-learning-col-left">
                    <ul className="e-learning-list">
                        <li>
                            Was ist ESRS?
                            <ul className="e-learning-list">
                                <li>Europäischer Standard zur Nachhaltigkeitsberichterstattung</li>
                                <li>Zwei allgemeine Standards und 10 themenspezifische Standards</li>
                                <li>Verbindlich für betroffene Unternehmen im Rahmen der CSRD</li>
                            </ul>
                        </li>
                    </ul>
                </div>

                <div className="e-learning-col-right">
                    <ELearningTable columns={keyTopicsTableData}/>
                </div>
            </div>
    )
}