var e=`---
summary: "The components of the visualization tool, what each is responsible for and how they call each other: the wizard in the browser, the FastAPI backend with its in-memory sessions, the Langdock API, and the prepared examples generated at build time."
nodes: {
  "User": {
    "details": [
      { "text": "picks a diagram type and pastes a law text, or picks a prepared example" },
      { "text": "refines the diagram via chat" }
    ]
  },
  "Wizard": {
    "details": [
      { "text": "guides through text, subarea and result" },
      { "text": "renders the diagram with Mermaid" },
      { "text": "keeps versions and highlights changes" },
      { "text": "exports SVG, Mermaid and Rulemapping XML" }
    ]
  },
  "Chat": {
    "details": [
      { "text": "sends the current diagram with each request" },
      { "text": "adds refined diagrams as new versions" }
    ]
  },
  "API": {
    "details": [
      { "text": "/vis-options suggests subareas" },
      { "text": "/mermaid creates the diagram" },
      { "text": "/refine applies the requested edits" }
    ]
  },
  "Sessions": {
    "details": [
      { "text": "in memory, 30 min TTL" },
      { "text": "keeps the law text and the conversation" }
    ]
  },
  "Client": {
    "details": [
      { "text": "picks the model per task" },
      { "text": "logs duration and token usage" }
    ]
  },
  "Langdock": {
    "details": [
      { "text": "Anthropic-compatible completion API" },
      { "text": "Sonnet for suggestions and diagrams" },
      { "text": "Haiku for refinements" }
    ]
  },
  "RIS": {
    "details": [
      { "text": "search API and consolidated law texts" },
      { "text": "target of the norm links in the diagrams" }
    ]
  },
  "Skill": {
    "details": [
      { "text": "Claude Code skill, run by the team" },
      { "text": "loads law texts and writes diagrams" }
    ]
  },
  "Presets": {
    "details": [
      { "text": "content collection ki-visualisierungen" },
      { "text": ".yaml metadata and .mmd diagrams" }
    ]
  }
}
---
flowchart TD
    User["<b>User</b><br/>visualizes a law text"]

    subgraph Frontend["Frontend (zfl-website)"]
        Wizard["<b>Wizard</b><br/>guides and renders"]
        Chat["<b>Chat</b><br/>refinement requests"]
    end

    subgraph Backend["Backend (zfl-tool-backend)"]
        API["<b>FastAPI routes</b><br/>suggest, create, refine"]
        Sessions["<b>Session store</b><br/>law text and conversation"]
        Client["<b>Langdock client</b><br/>model calls"]
    end

    subgraph Extern["External services"]
        Langdock["<b>Langdock API</b><br/>LLM completions"]
        RIS["<b>Rechtsinformationssystem<br/>(RIS)</b><br/>law texts"]
    end

    subgraph Build["Build time"]
        Skill["<b>gesetz-visualisieren skill</b><br/>generates examples"]
        Presets["<b>Prepared examples</b><br/>stored diagrams"]
    end

    User -->|"pastes text, picks subarea"| Wizard
    User -->|"types change requests"| Chat
    Wizard -->|"loads examples"| Presets
    Wizard -->|"POST /vis-options, /mermaid"| API
    Chat -->|"POST /refine"| API
    API -->|"stores and reads"| Sessions
    API -->|"prompts"| Client
    Client -->|"completion requests"| Langdock
    Skill -->|"writes"| Presets
    Skill -->|"loads law texts"| RIS

    classDef zentral fill:#fff3cd,stroke:#c9a227,stroke-width:2px
    classDef behoerde fill:#e8f0fe,stroke:#3b6fd4
    classDef privat fill:#f5f5f5,stroke:#999
    classDef parlament fill:#ede7f6,stroke:#7e57c2
    classDef gremium fill:#e6f4ea,stroke:#2d8a4a
    class Wizard zentral
    class Chat,API,Sessions,Client behoerde
    class User privat
    class Skill,Presets parlament
    class Langdock,RIS gremium
`;export{e as default};