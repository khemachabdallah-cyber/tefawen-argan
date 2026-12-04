# Algorithme - commander

## Pseudo-code

Fonction commander(produits, id, quantite)
  produit = chercher produit avec id dans produits
  Si produit introuvable
    Retourner "Produit introuvable"
  Sinon Si quantite > produit.stock
    Retourner "Stock insuffisant"
  Sinon
    produit.stock = produit.stock - quantite
    total = produit.prix * quantite
    Retourner "Commande validée : " + total + " DH"
  Fin Si
Fin Fonction

## Trace

| Etape | id | quantite | stock avant | test | resultat | stock apres |
|---|---|---|---|---|---|---|
| 1 | 99 | 1 | - | produit introuvable | Produit introuvable | - |
| 2 | 3 | 1 | 0 | 1 > 0 | Stock insuffisant | 0 |
| 3 | 4 | 10 | 5 | 10 > 5 | Stock insuffisant | 5 |
| 4 | 4 | 2 | 5 | 2 <= 5 | Commande validée : 220 DH | 3 |

## Tests

1. commander(produits, 99, 1) -> Produit introuvable
2. commander(produits, 3, 1) -> Stock insuffisant
3. commander(produits, 4, 2) -> Commande validée : 220 DH