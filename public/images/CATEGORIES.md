# Categorieen voor RUDISA foto's

Plaats eerst alle gedownloade foto's in:
- public/images/inbox/

Gebruik daarna deze categorieen in scripts/photo-map.csv:

- hero
- categories/banken
- categories/eettafels
- categories/stoelen
- categories/kasten
- categories/raamdecoratie
- categories/verlichting
- categories/accessoires
- styles/modern
- styles/landelijk
- styles/hotel-chique
- styles/japandi
- styles/tijdloos
- projects/moderne-woonkamer
- projects/landelijke-eetkamer
- projects/complete-make-over
- projects/appartement-inrichting
- showroom
- team
- service/interieuradvies
- service/raamdecoratie
- service/complete-woninginrichting

Script draaien:

```powershell
cd "C:\Users\31621\Desktop\Rudisa Woning Inrichting\rudisa-website"
node scripts/categorize-photos.mjs
```
