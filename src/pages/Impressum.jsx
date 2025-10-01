// src/pages/Impressum.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Impressum = () => {
  return (
    <>
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-8 text-gray-800 text-center">
        <h1 className="text-3xl font-bold mb-6">Impressum</h1>

        <section className="mb-6">
          <p className="font-semibold">Bürgerstiftung Nürnberg</p>
          <p>
            Nordring 98<br />
            90409 Nürnberg<br />
            Telefon: +49 (0) 9 11 / 660 45 57<br />
            E-Mail: <a href="mailto:info@buergerstiftung-nuernberg.de" className="text-blue-600 underline">info@buergerstiftung-nuernberg.de</a>
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Bankverbindung – Spendenkonto</h2>
          <p>
            Kontoinhaber: Bürgerstiftung Nürnberg<br />
            Bank: Sparkasse Nürnberg<br />
            IBAN: DE08 7605 0101 0006 6156 78<br />
            BIC: SSKNDE77XXX
          </p>
        </section>

        <section className="mb-6">
          <p>
            Rechtsfähige Stiftung des bürgerlichen Rechts, gegründet am 16. Juli 2001<br />
            Mitglied im Bundesverband Deutscher Stiftungen<br />
            Ausgezeichnet mit dem Gütesiegel der Initiative Bürgerstiftungen<br />
            Anerkannt als gemeinnützige und mildtätige Stiftung durch das Zentralfinanzamt Nürnberg.<br />
            Bescheid vom 15. Mai 2013, Steuer-Nr. 241/107/31201
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Vorstand</h2>
          <p>
            Vorstandsvorsitzender: Theophil Graband<br />
            Stellvertretende Vorsitzende: Lea Ebert, Nico Brunson, Manfred Ott, Erika Zeltner
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Inhaltlich verantwortlich</h2>
          <p>Nach § 5 TMG und § 55 Abs. 2 RStV</p>
        </section>

        <section className="mb-6">
          <p>
            Wir sind wegen Förderung von Bildung und Erziehung, Kunst und Kultur, Natur-, Umwelt- und Denkmalschutz,
            Jugend- und Altenhilfe sowie der öffentlichen Gesundheitspflege und Wohlfahrtspflege nach dem letzten uns
            zugegangenen Freistellungsbescheid bzw. nach der Anlage zum Körperschaftsteuerbescheid des Zentralfinanzamtes
            Nürnberg, Steuer-Nr. 241/107/31201, vom 3. August 2007 nach § 5 Abs. 1 Nr.9 des Körperschaftsteuergesetzes von
            der Körperschaftsteuer und nach § 3 Nr. 6 des Gewerbesteuergesetzes von der Gewerbesteuer befreit und dürfen
            steuerwirksame Zuwendungsbestätigungen ausstellen.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Rechtliche Hinweise</h2>
          <p>
            Die Bürgerstiftung Nürnberg prüft und aktualisiert die Informationen auf ihren Webseiten ständig. Trotz aller
            Sorgfalt können sich die Daten inzwischen verändert haben. Eine Haftung oder Garantie für die Aktualität,
            Richtigkeit und Vollständigkeit der zur Verfügung gestellten Informationen kann daher nicht übernommen werden.
          </p>
          <p>
            Dies gilt auch für alle anderen Internetseiten, auf die mit Hyperlinks verwiesen wird. Die Bürgerstiftung
            Nürnberg ist für den Inhalt der Internetseiten, die per Hyperlinks erreicht werden, nicht verantwortlich.
            Zudem behält sich die Bürgerstiftung Nürnberg das Recht vor, Änderungen oder Ergänzungen der bereitgestellten
            Informationen vorzunehmen.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Urheberrecht</h2>
          <p>
            Die Inhalte auf dieser und den übrigen Seiten (einschließlich der Texte, Bilder, Graphiken) und die Gestaltung
            der Seiten unterliegen – soweit nicht anders gekennzeichnet – dem Urheberrecht der Bürgerstiftung Nürnberg.
            Die Verbreitung ist nur mit schriftlicher Genehmigung der Bürgerstiftung Nürnberg zulässig.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Datenschutz</h2>
          <p>
            Ihre Daten sind uns wichtig. Deshalb gehen wir verantwortungsbewusst mit Ihren Informationen um. Ihre
            personenbezogenen Daten verwenden wir ausschließlich für interne Zwecke. Wie wir mit Ihren Daten umgehen,
            haben wir in unserer <a href="/privacy-notice" className="text-blue-600 underline">Datenschutzerklärung</a> zusammengefasst.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Datenschutzbeauftragter</h2>
          <p>
            Herr Peter Trappe<br />
            Bürgerstiftung Nürnberg<br />
            Nordring 98, 90409 Nürnberg<br />
            E-Mail: <a href="mailto:info@bftung-nuernberg.de" className="text-blue-600 underline">info@buergerstiftung-nuernberg.de</a>
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Webmaster</h2>
          <p>
            NN<br />
            Bürgerstiftung Nürnberg<br />
            Nordring 98, 90409 Nürnberg<br />
            E-Mail: <a href="mailto:info@buergerstiftung-nuernberg.de" className="text-blue-600 underline">info@buergerstiftung-nuernberg.de</a>
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Bildnachweis</h2>
          <p>
            Bürgerstiftung Nürnberg – Stadt Nürnberg/Giulia Iannicelli – ansonsten namentlich genannt
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Impressum;

