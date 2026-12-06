## Partie 2: algorithme de la commande

### Pseudo-code
ALGORITHME PrixCommande
VARIABLES
  nb, i, quantite : entier
  prix, total, remise, livraison, aPayer : réel
DÉBUT
  LIRE nb
  total ← 0
  POUR i DE 1 À nb FAIRE
    LIRE prix
    LIRE quantite
    total ← total + prix * quantite
  FIN POUR

  SI total >= 500 ALORS
    remise ← total * 0.10
  SINON SI total >= 300 ALORS
    remise ← total * 0.05
  SINON
    remise ← 0
  FIN SI

  SI (total - remise) < 200 ALORS
    livraison ← 30
  SINON
    livraison ← 0
  FIN SI

  aPayer ← total - remise + livraison
  AFFICHER "Total :", total
  AFFICHER "Remise :", remise
  AFFICHER "Livraison :", livraison
  AFFICHER "À payer :", aPayer
FIN

### Tableau de suivi
Commande: 2 produits. Produit 1: 120 DH × 2. Produit 2: 72 DH × 1.
| Instruction | nb | i | prix | quantite | total | remise | livraison | aPayer |
|---|---|---|---|---|---|---|---|---|
| LIRE nb | 2 | - | - | - | - | - | - | - |
| total ← 0 | 2 | - | - | - | 0 | - | - | - |
| POUR i=1, LIRE prix, quantite | 2 | 1 | 120 | 2 | 0 | - | - | - |
| total ← total + prix * quantite | 2 | 1 | 120 | 2 | 240 | - | - | - |
| POUR i=2, LIRE prix, quantite | 2 | 2 | 72 | 1 | 240 | - | - | - |
| total ← total + prix * quantite | 2 | 2 | 72 | 1 | 312 | - | - | - |
| calcul remise (5%) | 2 | 2 | 72 | 1 | 312 | 15.6 | - | - |
| calcul livraison | 2 | 2 | 72 | 1 | 312 | 15.6 | 0 | - |
| aPayer ← total - remise + livraison | 2 | 2 | 72 | 1 | 312 | 15.6 | 0 | 296.4 |