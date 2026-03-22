import { JeanChoices, handleOwnershipChange } from "./JeanChoices.js"
import { LocationChoices, handleLocationChange } from "./LocationChoices.js"
import { SubmissionButton, handleSurveySubmission } from "./SubmissionButton.js"
import { SubmissionList } from "./SubmissionList.js"

const container =  document.querySelector("#container")

const render = async () => {
    const jeansHTML = JeanChoices()
    const locationHTML =  await LocationChoices()
    const submitHTML = SubmissionButton()
    const submissionsHTML = await SubmissionList()

    container.innerHTML = `
        ${jeansHTML}
        ${locationHTML}
        ${submitHTML}
        ${submissionsHTML}
    `
}

// Add an event listener for custom event
// document.addEventListener("eventName", handlerFunction)
document.addEventListener("newSubmissionCreated", render)
document.addEventListener("click", handleSurveySubmission)
document.addEventListener("change", handleLocationChange)
document.addEventListener("change", handleOwnershipChange)
render()