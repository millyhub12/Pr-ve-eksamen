
// Importerer useState for å lagre og oppdatere informasjon
import { useState } from "react";

// Importerer designet til nettsiden
import "./App.css";

function App() {

  // Lagrer alle registrerte saker i en liste
  const [saker, setSaker] = useState([]);

  // Lagrer teksten brukeren skriver i tekstfeltet
  const [tekst, setTekst] = useState("");

  // Funksjon for å opprette en ny sak
  function opprett() {

    // Hindrer oppretting av tomme saker
    if (!tekst.trim()) return;

    // Legger til en ny sak i listen
    setSaker([...saker, {
      id: Date.now(), // Gir saken en ID basert på tidspunktet
      tekst: tekst, // Beskrivelsen av problemet
      status: "Åpen" // Nye saker får status Åpen
    }]);

    // Tømmer tekstfeltet etter oppretting
    setTekst("");
  }

  // Funksjon for å endre en eksisterende sak
  function endre(id) {

    // Finner saken ved hjelp av ID
    const sak = saker.find(s => s.id === id);

    // Åpner et vindu hvor brukeren kan endre teksten
    const nyTekst = window.prompt("Endre saken:", sak.tekst);

    // Kontrollerer at brukeren har skrevet inn tekst
    if (nyTekst !== null && nyTekst.trim() !== "") {

      // Oppdaterer teksten til den valgte saken
      setSaker(saker.map(s =>
        s.id === id ? { ...s, tekst: nyTekst } : s
      ));
    }
  }

  // Funksjon for å avslutte en sak
  function avslutt(id) {

    // Endrer statusen til Avsluttet på riktig sak
    setSaker(saker.map(sak =>
      sak.id === id ? { ...sak, status: "Avsluttet" } : sak
    ));
  }

  // Bestemmer hva som vises på nettsiden
  return (
    <div>

      {/* Overskrifter på nettsiden */}
      <h1>GrønnBank AS</h1>
      <h2>Brukerstøttesystem</h2>

      {/* Tekstfelt hvor brukeren beskriver problemet */}
      <input
        placeholder="Beskriv problemet"
        value={tekst}
        onChange={e => setTekst(e.target.value)}
      />

      {/* Knapp som kjører opprett-funksjonen */}
      <button onClick={opprett}>Opprett sak</button>

      <h2>Registrerte saker</h2>

      {/* Går gjennom listen og viser alle sakene */}
      {saker.map(sak => (
        <section key={sak.id}>

          {/* Viser beskrivelsen og statusen til saken */}
          <h3>{sak.tekst}</h3>
          <p>Status: {sak.status}</p>

          {/* Knapp for å endre saken */}
          <button onClick={() => endre(sak.id)}>
            Endre
          </button>

          {/* Knapp for å avslutte saken */}
          <button onClick={() => avslutt(sak.id)}>
            Avslutt
          </button>

        </section>
      ))}
    </div>
  );
}

// Gjør App tilgjengelig for resten av React-prosjektet
export default App;
