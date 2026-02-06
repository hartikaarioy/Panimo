# Vaatimusmäärittely

## Käyttäjät ja käyttöoikeudet

- **Kirjautuminen** tapahtuu käyttäjätunnuksella ja salasanalla.
- **Roolit**: Admin, SuperUser, User ja Guest (infotilan yleisnäkymä).
- **Audit trail**: kaikki muokkaukset kirjataan lokiin.

## Prosessit ja tuotteet

- **Tuotetyypit**: olut, lonkero ja siideri.
- **Vaiheet**: määriteltävissä panimokohtaisesti (esim. mäskäys, keitto, käyminen, kypsytys, pakkaus).
- **Seuranta**: vaiheiden aloitus/lopetus, mittaukset, muistiinpanot ja hälytykset.

## Sammiohallinta

- Sammion **tila**: vapaa, varattu, tuotannossa, puhdistuksessa.
- Sammion **sisältö**: tuotetiedot, resepti, eränumero.
- **Kalenterinäkymä**: aikajana, jossa näkyy missä sammiossa mitäkin tapahtuu.

## Näkymät

- **Yleisnäkymä**: read-only, päivittyy automaattisesti sovitun aikataulun mukaan.
- **Infotilan näkymä**: ulkoisille näytöille, voi sisältää esim. käynnissä olevat erät ja statusikonit.

## Integraatiot ja rajapinnat

- Mahdollisuus tuoda/ viedä dataa CSV/JSON-muodossa.
- API-rajapinta tulevaisuuden laajennuksia varten.

## Laatuvaatimukset

- **Luotettavuus**: lokitus ja tietojen eheys.
- **Käytettävyys**: selkeät tilanäkymät tuotantohenkilöstölle.
- **Tietoturva**: salasanat, roolipohjaiset oikeudet, loki.
