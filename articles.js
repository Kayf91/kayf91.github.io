/* Articles de la boutique KAYF. — générés depuis le gestionnaire de stock.
   Pour modifier un article : change son prix, son nom… directement ici.
   Pour marquer un article vendu : ajoute  "vendu": true  (ou supprime sa ligne).
   "pas": ["leboncoin"] = interdit sur Leboncoin → seul Vinted est proposé dans Acheter.
   "pas": ["vinted"]    = interdit sur Vinted → seul Leboncoin est proposé. */
const PRODUITS = [
  {"id": 902, "nom": "Tondeuse de précision Code Homme rechargeable cheveux barbe neuve", "prix": 20.0, "etat": "Neuf", "categorie": "Tondeuses & rasoirs", "nouveau": true, "photo": "photos/902.jpg"},
  {"id": 899, "nom": "Rasoir Philips OneBlade First Shave lame anti-friction neuf", "prix": 30.0, "etat": "Neuf", "categorie": "Tondeuses & rasoirs", "nouveau": true, "photo": "photos/899.jpg", "pas": ["leboncoin"]},
  {"id": 896, "nom": "Kit de rasage Goodmans Deluxe rechargeable rasoir tondeuse nez oreilles neuf", "prix": 20.0, "etat": "Neuf", "categorie": "Tondeuses & rasoirs", "nouveau": true, "photo": "photos/896.jpg", "pas": ["leboncoin"]},
  {"id": 889, "nom": "Coffret tondeuse Code Homme 10 en 1 rechargeable étanche IPX6 avec trousse neuf", "prix": 20.0, "etat": "Neuf", "categorie": "Tondeuses & rasoirs", "nouveau": true, "photo": "photos/889.jpg"},
  {"id": 881, "nom": "Parfum Yves Rocher L'Évidence eau de parfum 100 ml neuf", "prix": 30.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/881.jpg", "pas": ["leboncoin"]},
  {"id": 880, "nom": "Parfum Yves Rocher Granit Bleu eau de toilette 100 ml neuf", "prix": 30.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/880.jpg", "pas": ["leboncoin"]},
  {"id": 879, "nom": "Parfum Yves Rocher Bouquet Ambré eau de parfum 100 ml neuf", "prix": 30.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/879.jpg", "pas": ["leboncoin"]},
  {"id": 878, "nom": "Parfum Prada Paradoxe eau de parfum 50 ml neuf sous blister", "prix": 100.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/878.jpg", "pas": ["leboncoin"]},
  {"id": 877, "nom": "Parfum Prada Paradigme Le Parfum 50 ml neuf sous blister", "prix": 100.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/877.jpg", "pas": ["leboncoin"]},
  {"id": 876, "nom": "Parfum Prada Paradigme eau de parfum neuf sous blister", "prix": 110.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/876.jpg", "pas": ["leboncoin"]},
  {"id": 875, "nom": "Parfum Olfazeta Millésime extrait de parfum 70 ml neuf", "prix": 30.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/875.jpg", "pas": ["leboncoin"]},
  {"id": 874, "nom": "Parfum Narciso Rodriguez for him bleu noir eau de parfum 100 ml", "prix": 80.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/874.jpg", "pas": ["leboncoin"]},
  {"id": 873, "nom": "Parfum Narciso Rodriguez for her eau de parfum intense 100 ml neuf sous blister", "prix": 120.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/873.jpg", "pas": ["leboncoin"]},
  {"id": 872, "nom": "Parfum Montblanc Emblem eau de toilette 100 ml neuf sous blister", "prix": 60.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/872.jpg", "pas": ["leboncoin"]},
  {"id": 870, "nom": "Parfum Lacoste Original eau de parfum 100 ml neuf sous blister", "prix": 80.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/870.jpg", "pas": ["leboncoin"]},
  {"id": 869, "nom": "Parfum Guerlain L'Homme Idéal Cologne Forte eau de parfum neuf sous blister", "prix": 100.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/869.jpg", "pas": ["leboncoin"]},
  {"id": 868, "nom": "Parfum Giorgio Armani I Will eau de parfum 60 ml neuf sous blister", "prix": 80.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/868.jpg", "pas": ["leboncoin"]},
  {"id": 867, "nom": "Parfum Dior Homme Parfum neuf sous blister", "prix": 80.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/867.jpg", "pas": ["leboncoin"]},
  {"id": 866, "nom": "Parfum Chanel Bleu de Chanel L'Exclusif neuf sous blister", "prix": 100.0, "etat": "Neuf", "categorie": "Parfums", "nouveau": true, "photo": "photos/866.jpg", "pas": ["leboncoin"]},
  {"id": 857, "nom": "Montre Lacoste bracelet silicone bleu cadran crocodile avec boîte", "prix": 35.0, "etat": "Neuf", "categorie": "Montres", "photo": "photos/857.jpg"},
  {"id": 856, "nom": "Miroir grossissant x10 lumineux flexible à ventouse My Flexible Mirror", "prix": 10.0, "etat": "Neuf", "categorie": "Beauté", "photo": "photos/856.jpg"},
  {"id": 853, "nom": "Lait corps Nivea hydratation 400 ml", "prix": 2.0, "etat": "Neuf", "categorie": "Beauté", "photo": "photos/853.jpg", "pas": ["leboncoin"]},
  {"id": 708, "nom": "Rouges à lèvres Lancôme Matte Shaker - choix à 7,99 € l'unité", "prix": 7.99, "etat": "Neuf", "categorie": "Beauté", "stock": 4, "photo": "photos/708.jpg", "pas": ["leboncoin"]},
  {"id": 707, "nom": "Rasoir Gillette Labs Body + Intimate neuf", "prix": 10.0, "etat": "Neuf", "categorie": "Tondeuses & rasoirs", "photo": "photos/707.jpg", "pas": ["leboncoin"]},
  {"id": 701, "nom": "Montres homme Tom Miller et Arlanch neuves - au choix, vendues à l'unité", "prix": 17.0, "etat": "Bon état", "categorie": "Montres", "stock": 2, "photo": "photos/701.jpg"},
  {"id": 700, "nom": "Montre à gousset squelette argentée avec chaîne", "prix": 19.99, "etat": "Neuf", "categorie": "Montres", "photo": "photos/700.jpg"},
  {"id": 693, "nom": "Lancôme Clarifique Double Essence 150 ml neuf", "prix": 40.0, "etat": "Neuf", "categorie": "Beauté", "photo": "photos/693.jpg", "pas": ["leboncoin"]},
  {"id": 681, "nom": "Avène DermAbsolu Yeux soin regard 15 ml neuf", "prix": 5.0, "etat": "Neuf", "categorie": "Beauté", "stock": 3, "photo": "photos/681.jpg", "pas": ["leboncoin"]}
];
