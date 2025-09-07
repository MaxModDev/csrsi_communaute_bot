import * as path from "path"
import * as fs from "fs"

const tutorielFilePath = path.join(__dirname, "tutorielHandler")

type TutorielInfo = {
    membreId: string;
    salonId: string;
    niveau?: string;
    page: number;
    accesServeur: boolean;
    status: "ouvert" | "fermé";
}

export function loadData(): Map<string, TutorielInfo> {
    try {

        if (!fs.existsSync(tutorielFilePath)) {
            return new Map<string, TutorielInfo>()
        }

        const data = fs.readFileSync(tutorielFilePath, "utf8")

        const dataJson: [string, TutorielInfo][] = JSON.parse(data)

        console.log("Données des salons tutoriels : ", dataJson)

        return new Map<string, TutorielInfo>(dataJson);

    } catch (err) {
        console.error("Impossible de load les données des tutoriels : " + err);
        return new Map<string, TutorielInfo>()
    }
}

export function saveData(map: Map<string, TutorielInfo>) {
    try {

        const dataToStore = Array.from(map.entries())
        const JsonString = JSON.stringify(dataToStore, null, 4);

        fs.writeFileSync(tutorielFilePath, JsonString, "utf8")

    } catch (err) {
        console.error(err);
    }
}

export function resetData() {
    saveData(new Map<string, TutorielInfo>());
}
















