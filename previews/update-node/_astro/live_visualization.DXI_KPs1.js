var e=`---
summary: "How a law text is visualized live: the user pastes the text and picks a diagram type, the backend has Langdock suggest subareas and draw the chosen one, and the user then refines the diagram via chat."
nodes: {
  "preset": {
    "details": "Picks what to visualize: decision logic, process in practice or actors."
  },
  "paste": {
    "details": "Pastes the law text and clicks „Analysieren“."
  },
  "pick": {
    "details": "Picks one of the suggested subareas („Teilbereich“)."
  },
  "ask": {
    "details": "Types a change request in the chat, e.g. „add a step between C and D“."
  },
  "review": {
    "details": "Reads the reply, then refines further, switches versions or exports."
  },
  "postOptions": {
    "details": "Sends POST /vis-options with the text."
  },
  "listOptions": {
    "details": "Lists the subareas, those matching the picked diagram type first."
  },
  "postMermaid": {
    "details": "Sends POST /mermaid with session ID, name, diagram type and articles."
  },
  "render": {
    "details": "Renders the diagram as version v1 with its summary."
  },
  "postRefine": {
    "details": "Sends POST /refine with session ID, diagram type, current diagram and chat history."
  },
  "valid": {
    "details": "Does the response contain a diagram that parses as valid Mermaid? If not, the response is an answer, a follow-up question or an error."
  },
  "addVersion": {
    "details": "Adds the diagram as a new version and highlights the changes."
  },
  "promptOptions": {
    "details": "Sends the law text to Langdock with the analysis prompt."
  },
  "session": {
    "details": "Validates the JSON and opens a session with text and conversation (30 min TTL). Returns the session ID and the subareas."
  },
  "promptMermaid": {
    "details": "Appends the diagram prompt with the rules for the diagram type to the session."
  },
  "extract": {
    "details": "Extracts summary and Mermaid code and stores the conversation."
  },
  "promptRefine": {
    "details": "Sends the law text and instructions as system prompt, with the current diagram in the last message."
  },
  "apply": {
    "details": "Applies the edits to the diagram. If they don't match, asks Langdock once more for the full diagram. Returns reply, diagram and label."
  },
  "suggest": {
    "details": "Sonnet suggests up to 5 subareas with diagram type and articles (plus an optional actor overview) as JSON."
  },
  "draw": {
    "details": "Sonnet writes the summary and the Mermaid code."
  },
  "refine": {
    "details": "Haiku writes a reply and, for a change, a label and old/new edits (or the full diagram for larger rebuilds)."
  }
}
---
swimlane-beta TD
    subgraph U["User"]
        preset(["Pick diagram type"])
        paste["Paste law text"]
        pick["Pick subarea"]
        ask["Type change request"]
        review(["Review, refine or export"])
    end

    subgraph FE["Frontend"]
        postOptions["POST /vis-options"]
        listOptions["List subareas"]
        postMermaid["POST /mermaid"]
        render["Render version v1"]
        postRefine["POST /refine"]
        valid{"Valid diagram?"}
        addVersion["Add new version"]
        showReply["Show reply in chat"]
    end

    subgraph BE["Backend"]
        promptOptions["Send analysis prompt"]
        session["Open session"]
        promptMermaid["Append diagram prompt"]
        extract["Extract summary and code"]
        promptRefine["Send refine prompt"]
        apply["Apply edits"]
    end

    subgraph LD["Langdock"]
        suggest["Suggest subareas"]
        draw["Write diagram"]
        refine["Write reply and edits"]
    end

    preset --> paste
    paste --> postOptions
    postOptions --> promptOptions
    promptOptions --> suggest
    suggest --> session
    session -->|"session ID, subareas"| listOptions
    listOptions --> pick
    pick --> postMermaid
    postMermaid --> promptMermaid
    promptMermaid --> draw
    draw --> extract
    extract --> render
    render --> ask
    ask --> postRefine
    postRefine --> promptRefine
    promptRefine --> refine
    refine --> apply
    apply --> valid
    valid -->|Yes| addVersion
    valid -->|No| showReply
    addVersion --> showReply
    showReply --> review

    style review fill:#d4edda,stroke:#2d8a4a
    style render fill:#fff3cd,stroke:#c9a227
    style addVersion fill:#fff3cd,stroke:#c9a227
`;export{e as default};