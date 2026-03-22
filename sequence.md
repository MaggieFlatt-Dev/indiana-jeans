``` mermaid 

    sequenceDiagram
    participant Browser
    participant main.js
    participant LocationChoices.js
    participant API as JSON Server API
    participant DB as database.json
    participant DOM
    participant User

    Browser->>main.js: Load and execute
    main.js->>main.js: Call render()
    main.js->>LocationChoices.js: Call LocationChoices()
    LocationChoices.js->>API: GET request to /socioLocations
    API->>DB: Read socioLocations data
    DB-->>API: Return socioLocations array
    API-->>LocationChoices.js: Return location data
    LocationChoices.js->>LocationChoices.js: Generate HTML with location data
    LocationChoices.js-->>main.js: Return generated HTML
    main.js->>main.js: Combine HTML from all components
    main.js->>DOM: Update innerHTML
    DOM-->>User: Display rendered HTML
```
---------------------------------------
``` mermaid

sequenceDiagram
Title: Full Event-Driven flow of Application
participant User
    participant Document as Document (DOM)
    participant Main as main.js
    participant Button as SubmissionButton
    participant TransientState
    participant API as JSON Server API
    participant DB as database.json
    
    User->>Document: Clicks submit button
    Document->>Button: "click" event listener triggered
    Button->>TransientState: handleSurveySubmission()
    TransientState->>API: POST request
    API->>DB: Save submission
    API-->>TransientState: Response (201 Created)
    TransientState->>Document: Dispatch "newSubmissionCreated"
    Document->>Main: "newSubmissionCreated" event listener triggered
    Main->>API: Fetch latest submissions
    API->>DB: GET request
    DB-->>API: Return submissions
    API-->>Main: Return submissions data
    Main->>Document: Update DOM with new data
```

