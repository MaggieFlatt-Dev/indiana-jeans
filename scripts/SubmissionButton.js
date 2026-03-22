import { saveSurveySubmission } from "./transientState.js"


export const handleSurveySubmission = (clickEvent) => {
    if (clickEvent.target.id === "submission-button") {
        // If not clicked, alert!
            saveSurveySubmission()
            console.log("Button clicked!")
        }
    }

export const SubmissionButton = () => {
    return`<button id="submission-button">Save Submission</button>`   
}