---
name: "Forderungspfändung beim Drittschuldner"
visType: swimlane
summary: "Der Ablauf einer Forderungspfändung nach der ZPO: optionale Vorpfändung, Pfändungs- und Überweisungsbeschluss, Zustellung an Drittschuldner und Schuldner, Drittschuldnererklärung und anschließende Zahlung, Hinterlegung oder Einziehungsklage."
laws: ["ZPO"]
order: 0
articles:
  - "§829"
  - "§835"
  - "§840"
patterns: [enforcement]
nodes:
  "eingang":
    details: "Der Antrag geht beim Amtsgericht ein, bei dem der Schuldner seinen allgemeinen Gerichtsstand hat."
    refs:
      - { label: "§828 II", at: "__828.html" }
  "beschluss":
    details: "Das Gericht erlässt den Pfändungs- und Überweisungsbeschluss ohne Anhörung des Schuldners: Zahlungsverbot an den Drittschuldner, Verfügungsverbot an den Schuldner."
    refs:
      - { label: "§829 I", at: "__829.html" }
      - { label: "§834", at: "__834.html" }
      - { label: "§835 I", at: "__835.html" }
  "start":
    details: "Der Gläubiger hat einen vollstreckbaren Titel gegen den Schuldner, der eine Geldforderung gegen einen Dritten hat."
    refs:
      - { label: "§845 I S.1", at: "__845.html" }
  "antrag":
    details: "Antrag auf Erlass eines Pfändungs- und Überweisungsbeschlusses mit dem Formular; die Überweisung erfolgt nach Wahl des Gläubigers zur Einziehung oder an Zahlungs statt."
    refs:
      - { label: "§829 IV", at: "__829.html" }
      - { label: "§835 I", at: "__835.html" }
  "zustellenLassen":
    details: "Der Gläubiger lässt den Beschluss dem Drittschuldner zustellen, zusammen mit der Aufforderung zur Erklärung."
    refs:
      - { label: "§829 II S.1", at: "__829.html" }
      - { label: "§840 II S.1", at: "__840.html" }
  "zahlt":
    details: "Zahlt der Drittschuldner? Bei gepfändetem Kontoguthaben darf er erst 1 Monat nach Zustellung leisten."
    refs:
      - { label: "§835 III S.2", at: "__835.html" }
  "klage":
    details: "Einziehungsklage gegen den Drittschuldner mit Streitverkündung an den Schuldner. Bei mehrfacher Pfändung Klage auf Hinterlegung."
    refs:
      - { label: "§841", at: "__841.html" }
      - { label: "§856 I", at: "__856.html" }
  "erklaerung":
    details: "Der Drittschuldner erklärt binnen 2 Wochen ab Zustellung die Angaben nach § 840 I Nr. 1-5, auch gegenüber dem Gerichtsvollzieher möglich. Sonst haftet er für den Schaden."
    refs:
      - { label: "§840 I Nr. 1-5", at: "__840.html" }
      - { label: "§840 III", at: "__840.html" }
      - { label: "§840 II S.2", at: "__840.html" }
  "mehrfach":
    details: "Ist die Forderung für mehrere Gläubiger gepfändet?"
    refs:
      - { label: "§853", at: "__853.html" }
  "hinterlegt":
    details: "Hinterlegung beim Amtsgericht, dessen Beschluss zuerst zugestellt wurde; auf Verlangen eines Gläubigers ist der Drittschuldner dazu verpflichtet."
    refs:
      - { label: "§853", at: "__853.html" }
  "vorpf":
    details: "Der Gerichtsvollzieher stellt Drittschuldner und Schuldner die Benachrichtigung über die bevorstehende Pfändung zu. Sie wirkt wie ein Arrest, wenn die Pfändung binnen 1 Monat bewirkt wird."
    refs:
      - { label: "§845 I", at: "__845.html" }
      - { label: "§845 II", at: "__845.html" }
  "zustDS":
    details: "Mit der Zustellung an den Drittschuldner ist die Pfändung bewirkt."
    refs:
      - { label: "§829 III", at: "__829.html" }
  "zustS":
    details: "Der Gerichtsvollzieher stellt den Beschluss mit dem Zustellungsnachweis sofort dem Schuldner zu."
    refs:
      - { label: "§829 II S.2", at: "__829.html" }
  "schuldner":
    details: "Für den Schuldner gilt das Verfügungsverbot; er muss Auskunft erteilen und die Urkunden über die Forderung herausgeben."
    refs:
      - { label: "§829 I S.2", at: "__829.html" }
      - { label: "§836 III", at: "__836.html" }
---

```mermaid
swimlane-beta TD
    subgraph VG["Vollstreckungsgericht"]
        eingang["Antrag geht ein"]
        beschluss["Pfändungs- und<br/>Überweisungsbeschluss"]
    end

    subgraph GL["Gläubiger"]
        start(["Vollstreckbarer Titel"])
        antrag["Antrag auf Pfändungs- und<br/>Überweisungsbeschluss"]
        zustellenLassen["Zustellung veranlassen"]
        zahlt{"Zahlt der Drittschuldner?"}
        erhalten(["Gläubiger erhält Zahlung"])
        klage(["Einziehungsklage"])
    end

    subgraph DS["Drittschuldner"]
        erklaerung["Drittschuldnererklärung"]
        mehrfach{"Mehrfach gepfändet?"}
        hinterlegt(["Hinterlegung"])
    end

    subgraph GV["Gerichtsvollzieher"]
        vorpf["Vorpfändung"]
        zustDS["Zustellung an Drittschuldner"]
        zustS["Zustellung an Schuldner"]
    end

    subgraph SN["Schuldner"]
        schuldner(["Verfügungsverbot,<br/>Auskunftspflicht"])
    end

    start -.->|optional| vorpf
    start --> antrag
    antrag --> eingang
    eingang --> beschluss
    beschluss --> zustellenLassen
    zustellenLassen --> zustDS
    vorpf -.->|"Pfändung binnen 1 Monat"| zustDS
    zustDS --> zustS
    zustS --> schuldner
    zustDS --> erklaerung
    erklaerung --> mehrfach
    mehrfach -->|Ja| hinterlegt
    mehrfach -->|Nein| zahlt
    zahlt -->|Ja| erhalten
    zahlt -->|Nein| klage

    style erhalten fill:#d4edda,stroke:#2d8a4a
    style hinterlegt fill:#fff3cd,stroke:#c9a227
    style klage fill:#fff3cd,stroke:#c9a227
```
