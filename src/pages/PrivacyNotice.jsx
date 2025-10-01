import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyNotice = () => {
  return (
    <>
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-8 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">Datenschutzinformation – Datenschutz-Grundverordnung (DSGVO)</h1>

        <section className="mb-6">
          <p>
            Diese Datenschutzinformation unterrichtet Sie über die Verarbeitung Ihrer persönlichen Daten bei der Bürgerstiftung Nürnberg (BSN).
            Zu Ihren persönlichen Daten gehören gem. Art. 4 Nr. 1 DSGVO alle Informationen, die sich auf Ihre Person beziehen oder beziehen lassen,
            insbesondere mittels Zuordnung zu einer Kennung wie einem Namen oder zu einer Organisations- oder Personalnummer, mit der Ihre Person
            identifiziert werden kann.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Allgemeines</h2>
          <p>
            Wir freuen uns über Ihren Besuch auf unserer Internetseite und über Ihr Interesse an unserer Stiftung und ihren Tätigkeiten.
            Wir nehmen den Schutz Ihrer persönlichen Daten ernst und möchten, dass Sie sich bezüglich der Überlassung Ihrer Daten im Falle
            einer Beratung, Betreuung, der Förderung der Arbeit unserer Stiftung, der (Online-) Anmeldung zu unserem Mitmachparlament sowie
            als Besucher unserer Internetseiten sicher und wohl fühlen.
          </p>
          <p>
            Unsere Mitarbeiter:innen sind auf das Datengeheimnis nach der EU-Datenschutzgrundverordnung (EU-DSGVO) verpflichtet und werden
            regelmäßig auf den Gebieten des Datenschutzes und der Datensicherheit geschult. Im Folgenden möchten wir Ihnen darstellen, wie
            wir Ihre Daten schützen und was es für Sie bedeutet, wenn Sie unsere (Online-) Angebote nutzen.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Beschreibung und Umfang der Datenverarbeitung</h2>
          <p>
            Auf unserer Internetseite bieten wir Nutzern die Möglichkeit, sich unter Angabe personenbezogener Daten zu registrieren.
            Die Daten werden dabei in eine Eingabemaske eingegeben und an uns übermittelt und gespeichert. Eine Weitergabe der Daten
            an Dritte findet nicht statt. Folgende Daten werden im Rahmen des Registrierungsprozesses erhoben:
          </p>
          <ul className="list-disc list-inside text-left mt-4">
            <li>IP-Adresse des Nutzers</li>
            <li>Datum und Uhrzeit der Registrierung</li>
            <li>E-Mail-Adresse</li>
            <li>Titel</li>
            <li>Vorname</li>
            <li>Nachname</li>
            <li>Organisation</li>
            <li>Straße und Hausnummer</li>
            <li>Adresszusätze</li>
            <li>Ort</li>
            <li>Telefon</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Zwecke der Erhebung und Verarbeitung</h2>
          <p>
            Wir erheben und verwenden personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit dies zur Bereitstellung einer
            funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist, z.B. zur Erstellung einer Spendenbescheinigung,
            zur Übermittlung der Newsletter, für Veranstaltungen, zur Feststellung der Teilnahmeberechtigung am Kulturticket, zur Registrierung
            für unser Mitmachparlament sowie für die Einreichung von Ideen. Dort wird extern nur der registrierte Name veröffentlicht.
          </p>
          <p>
            Die Erhebung und Verwendung personenbezogener Daten unserer Nutzer erfolgt regelmäßig nur nach Einwilligung des Nutzers.
            Eine Ausnahme gilt in solchen Fällen, in denen eine vorherige Einholung einer Einwilligung aus tatsächlichen Gründen nicht
            möglich ist und die Verarbeitung der Daten durch gesetzliche Vorschriften gestattet ist.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Ihre Datenschutzrechte</h2>
          <p>
            Sie haben ein Recht auf Auskunft über die zu Ihrer Person gespeicherten personenbezogenen Daten, über die Zwecke der Verarbeitung,
            über eventuelle Übermittlungen an andere Stellen und über die Dauer der Speicherung. Zur Wahrnehmung Ihres Auskunftsrechts können
            Sie auch Auszüge oder Kopien erhalten.
          </p>
          <p>
            Sollten Daten unrichtig sein oder für die Zwecke, für die sie erhoben worden sind, nicht mehr erforderlich sein, können Sie die
            Berichtigung, Löschung oder Einschränkung der Verarbeitung verlangen. Sollten sich aus Ihrer besonderen persönlichen Situation
            Gründe gegen eine Verarbeitung Ihrer personenbezogenen Daten ergeben, können Sie einer Verarbeitung widersprechen.
          </p>
          <p>
            Wir werden in einem solchen Fall die Daten löschen und Ihre Registrierung aufheben. Bei Fragen zu Ihren Rechten und zur Wahrnehmung
            Ihrer Rechte kontaktieren Sie bitte die BSN.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Rechtsgrundlage für die Verarbeitung Ihrer personenbezogenen Daten</h2>
          <p>
            Rechtsgrundlage für die Verarbeitung Ihrer personenbezogenen Daten ist § 51 „Einwilligung“ des Datenschutz-Anpassungs- und
            Umsetzungsgesetzes (DSAnpUG-EU). Erhoben und verarbeitet werden Ihre Daten nur, soweit dies für den oben genannten Zweck erforderlich ist.
          </p>
          <p>
            Soweit eventuell weitere Daten nicht unmittelbar für die Durchführung der Registrierung erforderlich sind, stützt sich die Verarbeitung
            auf ein berechtigtes Interesse der BSN gem. Art. 6 Abs. 1 lit. F DSGVO.
          </p>
          <p>
            Ihre persönlichen Daten werden an externe Stellen nur nach Absprache mit Ihnen übermittelt.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Verantwortliche Stelle für die Verarbeitung Ihrer persönlichen Daten</h2>
          <p>
            Die zuständige und verantwortliche Stelle für die Erhebung, Verarbeitung und Nutzung Ihrer persönlichen Daten ist die BSN.
            Ihre Daten werden in einer Datenbank gespeichert und verarbeitet. Die technische Installation ist so gestaltet, dass nur ein
            festgelegter Kreis von Mitarbeiterinnen und Mitarbeitern der BSN zugriffsberechtigt ist und jeder unberechtigte Zugriff oder
            sonstige Kenntnisnahme der Daten nach dem aktuellen Stand der Technik ausgeschlossen ist.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Beschwerden über die Verarbeitung Ihrer personenbezogenen Daten</h2>
          <p>
            Sollten Sie Bedenken oder Fragen zu der Verarbeitung Ihrer personenbezogenen Daten haben und/oder weitere Informationen benötigen,
            wenden Sie sich bitte an den Datenschutzbeauftragten der BSN:
          </p>
          <p className="mt-4">
            Peter Trappe<br />
            Bürgerstiftung Nürnberg<br />
            Nordring 98, 90409 Nürnberg<br />
            E-Mail: <a href="mailto:info@buergerstiftung-nuernberg.de" className="text-blue-600 underline">info@buergerstiftung-nuernberg.de</a>
          </p>
          <p className="mt-4">
            Oder an den Landesbeauftragten für den Datenschutz und die Informationsfreiheit des Freistaates Bayern:<br />
            Prof. Dr. Thomas Petri<br />
            Postfach 22 12 19, 80502 München<br />
            Wagmüllerstraße 18, 80538 München<br />
            E-Mail: <a href="mailto:poststelle@datenschutz-bayern.de" className="text-blue-600 underline">poststelle@datenschutz-bayern.de</a>
	  </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Dauer der Speicherung</h2>
          <p>
            Ihre personenbezogenen Daten werden nur gespeichert, solange die Kenntnis der Daten für die Zwecke, für die sie erhoben worden sind,
            erforderlich ist oder gesetzliche oder vertragliche Aufbewahrungsvorschriften bestehen.
          </p>
        </section>

        <p className="text-sm text-gray-500 mt-8">Erstellt: 10.05.2018</p>
      </main>

      <Footer />
    </>
  );
};

export default PrivacyNotice;

