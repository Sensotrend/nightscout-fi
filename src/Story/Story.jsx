import React from 'react';

import Header from '../Header/Header';

const thlOrder = 'https://thl.fi/documents/920442/2816495/THL_maarays_1-2023_Omatietovarantoon_hyvaksyttyjen_hyvinvointisovellusten_sertifioinnista.pdf/044d0dc7-1bf0-bd55-c224-c116de754979';
const thlRequirements = 'https://thl.fi/documents/920442/2816495/THL_maarays_6_2021_hyvinvointisovellusten_vaatimukset.pdf/7efc2543-1093-43b6-9509-c9bdfeee40c7';

const Story = () => (
  <main id="story">
    <Header />
    <section id="end-of-story">
      <div className="container">
        <h1>Palvelun tarina on päättynyt</h1>
        <p className="ingress">Nightscout Connect -palvelu mahdollisti Nightscout-sovellusten
          käytön Kanta-järjestelmän Omatietovarannon yhteydessä. Palvelun toiminta päättyi
          30.11.2023.</p>
        <p>Palvelu ei enää ole käytössä, eikä siihen voi kirjautua. Tämä sivu on jätetty
          muistoksi palvelusta ja sen tarinasta.</p>
      </div>
    </section>
    <section id="nightscout-connect">
      <div className="container">
        <h2>Mikä Nightscout Connect?</h2>
        <p>Nightscout on avoimen lähdekoodin kehittäjäyhteisö, joka kehittää innovatiivisia
          palveluita verensokerin etäseurantaan ja jopa automatisoituun insuliinin annosteluun.
          Yhteisössä on satoja sovelluskehittäjiä ja tuhansia vapaaehtoisia, jotka luovat ja
          hiovat palveluiden käyttöohjeita ja auttavat toisia ihmisiä palveluiden
          käyttöönotossa.</p>
        <p>Nightscout Connect -palvelun idea oli tarjota Nightscout-rajapinta
          Kanta-järjestelmän Omatietovarannon yhteydessä. Tällöin palvelun käyttöönotto
          helpottui, kun sovelluksia käyttävän ihmisen tai perheen ei tarvinnut pystyttää
          omaa palvelinympäristöä. Tarkoitus oli myös helpottaa sovellusten käsittelemien
          tietojen jakamista lääkärin ja hoitajan kanssa.</p>
        <p>Palvelun tarina alkoi Sosiaali- ja terveysministeriön vuonna 2017 julkistamasta
          suunnittelukilpailusta. Kilpailussa valittiin kolme voittajaa integroitaviksi
          Omatietovarantoon. Nightscout.fi-palvelu oli yksi näistä kolmesta ja ainoa, joka
          integraation lopulta toteutti loppuun saakka.</p>
        <p>Työstimme kilpailutyötä varten videon, joka tiivistää palvelun idean. Itse video ei
          lopulta edes ehtinyt mukaan kilpailutyöhön, mutta julkistettakoon se tässä.</p>
      </div>
    </section>
    <section id="nightscout-connect-video">
      <div className="container">
        <div className="video">
          <iframe width="100%" src="https://www.youtube-nocookie.com/embed/3rNMwO_KU1I"
            title="Nightscout Connect -video" frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen></iframe>
        </div>
      </div>
    </section>
    <section id="reasons">
      <div className="container">
        <h2>Palvelun loppumisen syyt</h2>
        <p>Välitön syy palvelun toiminnan loppumiselle oli se, että vuonna 2023 voimaan
          tullut asiakastietolaki ja sitä täydentävät THL:n määräykset asettivat uusia
          vaatimuksia Omatietovarantoon liittyville sovelluksille. Näitä uusia vaatimuksia olivat
          esimerkiksi saavutettavuusselvitykset ja tietoturvallisuuden auditointi ulkopuolisen
          tahon toimesta. Sekä saavutettavuus että tietoturva ovat kiistatta tärkeitä asioita,
          jotka kaikkien verkkopalveluiden täytyy hoitaa kuntoon. Uudet määräykset kuitenkin
          keskittyivät lähinnä siihen, kuinka nämä asiat dokumentoidaan ulkopuolisille ja
          varmennetaan ulkopuolisten toimijoiden toimesta. Tämän dokumentaation tuottaminen
          olisi aiheuttanut paljon uutta työtä ja lisäksi pelkistä auditointimaksuistakin olisi
          kertynyt vähintään viisinumeroinen summa.</p>
        <p>Suurempi syy palvelun toiminnan loppumiselle, ja pääasiallinen syy sille, että emme
          lähteneet täyttämään uusia vaatimuksia, oli kuitenkin se, että Omatietovaranto
          palveluympäristönä oli meille massiivinen pettymys ja ylipäätäänkin kiistatta
          katastrofaalinen epäonnistuminen.</p>
        <p>Omatietovarannon oli tarkoitus toimia ekosysteeminä, jossa kansalainen voi
          hallinnoida itse tuottamiaan terveys- ja hyvinvointitietoja ja jonka avulla hän voi
          jakaa tietoja eri hyvinvointisovellusten kesken ja myös terveydenhuollon
          ammattilaisille. Lähes seitsemän vuotta palvelun lanseeraamisen jälkeen palveluun oli
          liittyneenä neljä eri sovellusta. Kaksi niistä (Nightscout Connect ja Sensotrend
          Connect) olivat saman sovellustoimittajan toteuttamia. Eri toimittajien sovellukset
          eivät millään tavoin jakaneet tietoja keskenään, eikä Omatietovaranto millään
          tavalla helpottanut tietojen jakamista terveydenhuollon ammattilaisten kanssa -
          pikemminkin vain hankaloitti sitä.</p>
        <p>Verensokerin etäseurantapalvelusta hyötyvät kaikkein eniten diabetesta sairastavien
          lasten perheet, ja nämä perheet olivat alusta saakka meille tärkein kohderyhmä.
          Kilpailutyössämme ja sen jälkeisissä sopimusneuvotteluissa nostimme esiin suurimpana
          riskinä sen, että Omatietovarannossa ei tuolloin ollut mahdollista käsitellä lasten
          tietoja. Kaikki osapuolet pitivät tuolloin kuitenkin selvyytenä sitä, että tuo
          ominaisuus on tulossa ja kyse oli vain toteutuksen aikataulusta. Lopulta kävi
          ilmeiseksi, että Kelalla ei ollut aikomusta ainakaan lähitulevaisuudessa laajentaa
          Omatietovarannon käyttöä kattamaan pienten lasten tietoja, vaan Omatietovarantoon
          saattoi perustaa tilin ainoastaan henkilölle, jolla on omat sähköiset
          tunnistautumisvälineet.</p>
        <p>Kaikki muukin kehitys Omatietovarannossa oli hyvin hidasta ja tuskallista.
          Tarjolla oli vain keppiä, eikä lainkaan porkkanaa. Mikään ei viitannut siihen, että
          Omatietovarannosta olisi tulossa hyvinvointisovelluksille elinkelpoinen
          ekosysteemi.</p>
      </div>
    </section>
    <section id="effects">
      <div className="container">
        <h2>Mitä palvelun päättyminen tarkoitti käytännössä?</h2>
        <p>THL:n <a href={thlOrder}>määräys 1/2023 omatietovarantoon aiemmilla
          hyväksymiskriteereillä hyväksyttyjen hyvinvointisovellusten sertifioinnista</a> sanoi,
          että <q cite={thlOrder}>määräyksen kohteena olevissa hyvinvointisovelluksissa <a
          href={thlRequirements}>määräyksen 6/2021</a> mukaiset vaatimukset tulevat voimaan
          viimeistään 1.12.2023, johon mennessä kaikkien tuotantokäytössä toimivien
          hyvinvointisovellusten on suoritettava hyväksytty sertifiointi ja
          rekisteröinti.</q></p>
        <p>Emme yllä mainituista syistä suorittaneet tuota vaadittua sertifiointia
          nightscout.fi-palvelulle, vaan katkaisimme tietojen siirtämisen Omatietovarantoon
          30.11.2023.</p>
        <p>Omatietovarantoon jo tallentuneet tiedot säilyivät siellä. Tietoja ei kuitenkaan
          enää siirry Nightscout-sovelluksista Omatietovarantoon eikä Omatietovarannosta
          Nightscout-sovelluksiin.</p>
        <p>Kuulemme edelleen mielellämme kaikkia ajatuksia! Ole ihmeessä yhteydessä, <a
          href="mailto:info@sensotrend.com">info@sensotrend.com</a>.</p>
      </div>
    </section>
    <section id="todo">
      <div className="container">
        <h2>Kuinka Nightscout-sovellusten käyttöä voi jatkaa?</h2>
        <p>Koska Omatietovarantoa ei enää voi käyttää Nightscout-tietojen tallentamiseen ja
          jakamiseen, Nightscout-palvelulle tarvitaan erillinen asennus.</p>
        <p>Perinteisesti jokainen palvelua käyttävä ihminen tai perhe on tehnyt oman ja itse
          ylläpitämänsä asennuksen. Ohjeet tähän löytyvät <a
          href="https://github.com/nightscout/cgm-remote-monitor">Nightscoutin
          versionhallintajärjestelmästä</a>. Tämä menetelmä edellyttää rekisteröitymistä
          useampaan eri palveluun ja jonkin verran eri työvaiheita. Kymmenet tuhannet
          ei-tekniset ihmiset ovat kuitenkin tässä onnistuneet, eli pelko pois. Tukea saa
          tarvittaessa Facebookin vertaistukiryhmistä.</p>
        <p>Toinen vaihtoehto on käyttää palveluita, jotka tarjoavat Nightscout-ympäristön
          palveluna, samaan tapaan kuin Nightscout Connect tarjosi. Tällaisia palveluita ovat
          esimerkiksi <a href="https://t1pal.com/">T1Pal</a> ja <a
          href="https://ns.10be.de">ns.10be.de</a>. Näiden palveluiden avulla
          Nightscout-asennuksen käyttöönotto on helpompaa, mutta edellyttää joko englannin tai
          saksan kielen taitoa. Näillä palveluilla on pieni kuukausittainen käyttömaksu.</p>
        <p>Sekä oman Nightscout-asennuksen pystytyksestä että Nightscout-palveluiden käytöstä
          voi keskustella esimerkiksi Facebook-ryhmässä <a
          href="https://www.facebook.com/groups/372238109638225">Nightscout Suomi (Finland)
          Virallinen</a>.</p>
        <p>Nightscout-tietoja voi jakaa terveydenhuollon ammattilaiselle suoraan
          Nightscout-palvelusta. Liitä vain Nightscout tietolähteeksi <a
          href="https://www.sensotrend.fi/dashboard/">Sensotrend Dashboard
          -sovelluksessa</a>.</p>
      </div>
    </section>
    <section id="thankyou">
      <div className="container">
        <h2>Kiitokset</h2>
        <p>Lopuksi kiitokset kaikille tarinan osapuolille!</p>
        <p>Kiitokset kaikille teille, jotka käytitte palvelua.</p>
        <p>Suuri kiitos myös kaikille teille, jotka annoitte palautetta ja kehitysideoita!
          Uskoaksemme pystyimme vastaamaan lähes kaikkiin niistä.</p>
        <p>Erityisen suuret kiitokset Sosiaali- ja terveysministeriölle rohkeasta kokeilusta
          sekä Omatietovarannon edistämisen että etenkin suunnittelukilpailun osalta. Te
          mahdollistitte tämän palvelun syntymisen ja toimimisen. Jos ei mitään yritä, ei voi
          onnistuakaan. Toisaalta on hyvä huomata, milloin on yritetty riittävästi ja on aika
          luovuttaa. Tämä hetki tuli meidän palvelumme osalta eteen marraskuussa 2023.</p>
        <p>Aivan erityinen kiitos kuuluu tietysti Nightscout-yhteisölle, jonka luomat
          sovellukset jatkossakin helpottavat elämää diabeteksen kanssa ja jonka aktiivisuus ja
          anna hyvän kiertää -asenne luovat kaikesta huolimatta uskoa tulevaisuuteen!</p>
        <p><i>- Sensotrendin tiimi</i></p>
        <p>Palvelun lähdekoodi on edelleen nähtävillä <a
          href="https://github.com/Sensotrend/nightscout-fi">GitHubissa</a>.</p>
      </div>
    </section>
  </main>
);

export default Story;
