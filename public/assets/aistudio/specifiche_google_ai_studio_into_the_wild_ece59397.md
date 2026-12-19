# Specifiche di Progetto: "Into the Wild" – Gita in Montagna B.Est III

> **Istruzione per Google AI Studio:** Usa questo documento come specifica completa per progettare e sviluppare una web-app moderna, mobile-first, semplice e intuitiva destinata alle studentesse e allo staff della classe **B.Est III (IAL Toscana)** per la gita di due giorni sulle Alpi Apuane. Non aggiungere funzionalità o testi superflui non richiesti (in particolare **nessun calcolatore di costi o sezione segreteria**).

---

## 1. Identità, Obiettivo e Target

- **Titolo del sito:** Into the Wild
- **Sottotitolo:** Gita in montagna • Classe B.Est III (IAL Toscana)
- **Destinazione:** Rifugio Del Freo – Foce di Mosceta, Alpi Apuane (1.180 m s.l.m.)
- **Date:** Giovedì 25 e Venerdì 26 Marzo 2027
- **Costi:** Coperti interamente dalla scuola (IAL Toscana) — indicarlo con un badge pulito e rassicurante in panoramica, senza tabelle economiche.
- **Target principale:** Studentesse (consultazione da smartphone per sapere cosa portare, cosa fare, regole del rifugio e gestione pasti).
- **Target secondario:** Staff accompagnatore (controllo rapido di programma, logistica auto, numeri utili e checklist operativa).

---

## 2. Design System & Principi UI/UX

- **Stile:** Contemporaneo, ispirato alle app outdoor moderne (*Komoot*, *AllTrails*, *Airbnb*). Layout pulito a **Bento Grid**, molto spazio bianco, zero muri di testo, titoli autoesplicativi e icone vettoriali immediate.
- **Approccio Mobile-First:** Navigazione a **4 schede autonome** (senza scorrimento infinito di tutta la pagina):
  - Su **Mobile:** Bottom navigation bar fissa in basso con icone e label brevi.
  - Su **Desktop:** Top navigation bar pulita con pillole di navigazione.
- **Palette Cromatica (Natura / Alpi Apuane):**
  - Sfondo principale: Pietra chiarissima / Sabbia calda (`#F6F7F4` o `#F8F7F3`).
  - Card: Bianco puro (`#FFFFFF`) con bordi sottili (`#E5E7EB` / `#E4E2DC`) e angoli molto arrotondati (`rounded-2xl` / `rounded-3xl`).
  - Colore primario: Verde bosco / Salvia scuro (`#234E3B`).
  - Colore di accento (avvisi importanti, divieti, call-to-action): Terracotta / Arancio outdoor (`#C85A32`).
  - Testo: Antracite (`#1C2420`) e grigio ardesia (`#526058`).
- **Immagine in evidenza (Hero):**
  - URL foto Rifugio Del Freo: `https://www.caivaldarnoinferiore.it/wp-content/uploads/2019/12/79093220_1491256211021744_7429168711879098368_n.jpg`
  - Prevedere un fallback elegante (gradiente alpino/illustrazione minimal) nel caso l'immagine esterna non si carichi.

---

## 3. Architettura delle 4 Schede Autonome

### SCHEDA 1: Panoramica (Home)
1. **Hero Card** con la foto del Rifugio Del Freo, badge date (`25–26 Marzo 2027`), titolo **Into the Wild**, sottotitolo **Gita in montagna • B.Est III (IAL Toscana)** e badge **"Costi coperti da IAL Toscana"**.
2. **4 Card KPI Sintetiche (Bento Grid):**
   - **Ritrovo:** Giovedì 25 Marzo, ore 09:00 – Levigliani.
   - **Rientro:** Venerdì 26 Marzo, ore 17:00 – Levigliani.
   - **Trekking:** Sentiero CAI 119 (via Voltoline) • ~1h 30m • Difficoltà medio-bassa (E).
   - **Quota & Rifugio:** Foce di Mosceta • 1.180 m s.l.m.
3. **Box Logistica Auto & Maps:**
   - Nota chiara: *"Da Levigliani ci sposteremo in auto fino all'ingresso dell'Antro del Corchia / attacco del sentiero. È fondamentale accordarsi per muovere meno auto possibile (carpooling)."*
   - Pulsanti diretti:
     - **Apri Levigliani su Google Maps**
     - **Apri Antro del Corchia su Google Maps**
     - **Info percorso sito Rifugio:** `https://www.rifugiodelfreo.it/come%20arrivare.htm`

---

### SCHEDA 2: Programma (Switch Giorno 1 / Giorno 2)
Inserire un selettore rapido in alto (**Giorno 1 – Gio 25 Mar** | **Giorno 2 – Ven 26 Mar**) con timeline visiva essenziale.

#### Giorno 1 – Giovedì 25 Marzo 2027
- **09:00 | Ritrovo a Levigliani:** Incontro del gruppo e organizzazione auto (meno vetture possibili) per raggiungere l'ingresso dell'Antro del Corchia.
- **Mattina | Trekking verso il Rifugio:** Salita lungo il **Sentiero CAI 119** passando per **Le Voltoline** (~1 ora e 30 minuti, difficoltà tecnica medio-bassa, sentiero escursionistico).
- **Pranzo | Al sacco** *(portato da casa)*.
- **Pomeriggio | Arrivo e sistemazione al Rifugio Del Freo:** Presa possesso camere, **attività naturalistiche** e **giochi nel tempo libero** (merende al sacco).
- **Sera | Cena in rifugio.**
- **22:00 | Spegnimento luci e riposo:** Alle 22:00 la luce elettrica si spegne e occorre essere tutti a letto.

*(Nota: Nessuna sezione o avviso sul maltempo).*

#### Giorno 2 – Venerdì 26 Marzo 2027
- **Mattina | Colazione in rifugio** e ritiro dei **panini per il pranzo** preparati dal rifugio.
- **10:00 | Partenza dal rifugio:** Si lascia la struttura e si riscende sullo stesso sentiero (CAI 119) verso l'Antro del Corchia (~1h 30m).
- **Tarda mattinata / Pomeriggio | Visite guidate:** Visita all'**Antro del Corchia** e alle **Miniere di Argento Vivo**. Pranzo con i panini del rifugio (merende al sacco).
- **Pomeriggio | Rientro a Levigliani:** Permanenza a Levigliani con il gruppo.
- **17:00 | Conclusione delle attività** e rientro a casa.

---

### SCHEDA 3: Zaino Interattivo (Checklist salvabile)
Una checklist interattiva con **salvataggio automatico su `localStorage`** e barra di avanzamento (*es. "Zaino pronto: 4 / 11"*), più un pulsante discreto "Azzera spunte".

#### Banner Rosso/Terracotta in cima: "REQUISITI OBBLIGATORI (Pena esclusione dalle attività)"
Evidenziare con massima chiarezza grafica i **2 obblighi tassativi**:
1. **Scarpe da trekking / con suola scolpita:** Chi si presenta con **scarpe lisce** NON potrà partecipare alle attività.
2. **Almeno 1 Litro d'acqua nello zaino:** Chi non porta l'acqua NON potrà partecipare alle attività.

#### Categorie della Checklist
- **Essenziali & Obbligatori:**
  - Scarpe da trekking con suola scolpita *(no scarpe lisce)*
  - Borraccia / bottiglia con **almeno 1 Litro d'acqua**
  - **Sacchetto per i propri rifiuti** (e porta-mozziconi per chi fuma)
- **Notte & Igiene in Rifugio:**
  - **Sacco a pelo** *(oppure, se non lo hai, almeno **lenzuolo e federa per il cuscino**)*
  - **Asciugamano personale** *(non ci sono docce, ma ci si lava a lavabo/bidet)*
  - Necessaire essenziale per lavarsi (spazzolino, dentifricio, sapone, fazzoletti)
  - Ciabatte leggere / scarpe comode per stare in rifugio
- **Pasti & Merende:**
  - Colazione (se non fatta a casa), **pranzo al sacco Giorno 1** e **merende per entrambi i giorni**
- **Abbigliamento:**
  - Abbigliamento comodo a strati adatto alla montagna (fine marzo a 1.180 m) e ricambio essenziale

#### Box "Regola d'Oro dello Zaino"
- *"Non portare cose superflue: nello zaino occupano tanto spazio e pesano durante la salita di 1h 30m!"*
- *"Nessuna attrezzatura tecnica specifica richiesta."*

---

### SCHEDA 4: Rifugio, Pasti & Staff

#### 1. Schema Pasti (Visuale e immediato)
| Momento | Giorno 1 (Gio 25) | Giorno 2 (Ven 26) |
| :--- | :--- | :--- |
| **Colazione** | Al sacco / da casa | In rifugio |
| **Pranzo** | Al sacco (da casa) | Panini preparati dal rifugio |
| **Merende** | Al sacco (da casa) | Al sacco (da casa) |
| **Cena** | In rifugio | — |

#### 2. Vita in Rifugio (Card "Survival Guide")
Presentare le regole del rifugio come **5 card visive chiare** con icone:
- **Niente Docce:** L'acqua in quota è limitata, le docce non sono disponibili. Ci si può lavare tranquillamente a **lavabo e bidet** (portare l'asciugamano).
- **Luce fino alle 22:00:** L'elettricità è attiva dal buio fino alle **22:00**. Alle 22:00 tutti a letto.
- **Prese & Telefoni:** Ci sono prese elettriche per ricaricare i cellulari, ma **la rete prende poco e male**.
- **Rifiuti & Mozziconi (Tolleranza Zero):** Ognuno riporta a valle i propri rifiuti nel proprio sacchetto. **Non saranno tollerati mozziconi di sigaretta buttati per terra** (usare il sacchetto/posacenere portatile).
- **Sacco a pelo / Lenzuola:** Obbligatorio sacco a pelo oppure lenzuolo + federa per il cuscino.

#### 3. Area Staff & Contatti Utili (Card dedicata in fondo alla scheda)
Progettata per essere utile sia allo staff che alle studentesse/famiglie in caso di necessità, con pulsanti cliccabili `tel:` per chiamare subito:
- **Personale Accompagnatore:**
  - **Docente:** Diego Palazzi
  - **Tutor didattico:** Matteo Palazzi
- **Contatti Strutture & Emergenze:**
  - **Rifugio Del Freo (Fisso):** `+39 0584 778007`
  - **Rifugio Del Freo (Cellulare gestore):** `+39 333 7343419`
  - **Antro del Corchia (Info/Biglietteria):** `+39 0584 778405`
  - **Emergenze / Soccorso Alpino:** `112`
- **Mini-Checklist Rapida Staff** *(espandibile o discreta)*:
  - Verifica carpooling a Levigliani (ore 09:00)
  - Controllo scarpe idonee e 1L d'acqua prima della partenza sul sentiero 119
  - Verifica consegna panini dal rifugio prima delle 10:00 (Giorno 2)
  - Appello finale e conclusione attività a Levigliani (ore 17:00)