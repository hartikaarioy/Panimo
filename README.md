# Panimo – sammiohallinnan verkkosovellus

Tämä repo sisältää selainpohjaisen sammiohallinnan työkalun pienpanimoille. Sovellus tukee oluen, lonkeron ja siiderin valmistuksen vaiheita, seurantaa, logitusta sekä viestintään tarkoitettua infotilan näkymää.

## Käynnistys

Avaa `index.html` selaimessa tai käynnistä paikallinen staattinen palvelin:

```bash
python -m http.server 8000
```

Selaa osoitteeseen <http://localhost:8000>.

## Keskeiset näkymät

- **Kirjautuminen**: käyttäjätunnus + salasana.
- **Käyttäjätasot**: Admin, SuperUser, User ja Guest.
- **Yleisnäkymä**: vain luku -näkymä, joka päivittyy sovitun aikataulun mukaan (esim. näytöt panimolla tai verkkopalvelussa).
- **Kalenterinäkymä**: näyttää sammioiden tilanteen ja sen, mitä kussakin sammiossa on meneillään.
- **Infotilan näkymä**: esitettäväksi panimon viestinnässä panimolla tai verkkopalvelussa.

## Toiminnalliset kokonaisuudet

- **Prosessiseuranta**: oluen, lonkeron ja siiderin valmistuksen vaihekohtainen seuranta.
- **Logitus**: tapahtumien ja vaiheiden kirjaukset (kuka, mitä, milloin).
- **Sammiohallinta**: sammioiden tila, sisältö ja varauskalenteri.
- **White label**: ulkoasu muokattavissa panimokohtaisesti `config.js`-tiedoston avulla.

Lisää yksityiskohtia löytyy dokumentaatiosta.

- [Vaatimusmäärittely](docs/requirements.md)
- [White label -ohjeistus](docs/white-labeling.md)
