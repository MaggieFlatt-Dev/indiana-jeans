// SHOPPING CART
// Set up the transient state data structure and provide initial values
const transientState = {
    ownsBlueJeans: undefined,
    socioLocationId: 0
}

// "setter" functions to modify each property of transient state
export const setOwnsBlueJeans = (chosenOwnership) => {
    transientState.ownsBlueJeans = chosenOwnership
}

export const setSocioLocationId = (chosenLocation) => { 
    transientState.socioLocationId = chosenLocation
}

//Function to convert transient state to permanent state
export const saveSurveySubmission = async () => {
    //Start building the POST request here
    
    const postOptions = {
         method: "POST",
         headers: {
             "Content-Type": "application/json"
            }, 
            body: JSON.stringify(transientState)
        } 

        //TODO: Add fetch() call here  
    const response = await fetch("http://localhost:8088/submissions", postOptions)

// Dispatch a custom event when the submission is complete
// document.dispatchEvent(new CustomEvent("eventName"))
    const newSubmissionEvent = new CustomEvent("newSubmissionCreated")
    document.dispatchEvent(newSubmissionEvent)
}