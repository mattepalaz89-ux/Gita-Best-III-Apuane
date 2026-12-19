# Into the Wild — Gita in Montagna B.Est III (IAL Toscana)

Web-app mobile-first dedicata alle studentesse e allo staff della classe **B.Est III (IAL Toscana)** per la gita di due giorni al **Rifugio Del Freo** (Foce di Mosceta, Alpi Apuane — 1.180 m s.l.m.), **25–26 Marzo 2027**.

## Sezioni incluse

1. **Panoramica:** informazioni chiave su ritrovo, rientro, trekking (Sentiero CAI 119 via Voltoline), quota, carpooling e collegamenti rapidi a Google Maps e al sito del rifugio.
2. **Programma:** timeline suddivisa tra **Giorno 1 (Gio 25 Mar)** e **Giorno 2 (Ven 26 Mar)**.
3. **Zaino Interattivo:** requisiti obbligatori in evidenza, checklist categorizzata con salvataggio automatico in `localStorage`, barra di avanzamento e azzeramento rapido.
4. **Rifugio, Pasti & Staff:** schema pasti, guida alla vita in rifugio, contatti cliccabili (`tel:`) e mini-checklist operativa per lo staff.

## Sviluppo locale

```bash
npm install
npm run dev
```

L'applicazione sarà disponibile su `http://localhost:3000`.

## Build statica (GitHub Pages / hosting statico)

```bash
npm run build
```

I file pronti per la pubblicazione vengono generati nella cartella `dist/` con percorsi relativi (`base: './'`) compatibili con GitHub Pages.

## Test automatici

```bash
npx tsx --test src/utils/checklist.test.ts
```
