const produits = [
  { id: 1, nom: "Huile d'argan cosmétique", categorie: "beauté", prix: 120, stock: 14 },
  { id: 2, nom: "Huile d'argan alimentaire", categorie: "cuisine", prix: 150, stock: 8 },
  { id: 3, nom: "Amlou", categorie: "cuisine", prix: 72, stock: 0 },
  { id: 4, nom: "Savon à l'argan", categorie: "beauté", prix: 25, stock: 40 },
  { id: 5, nom: "Miel de thym", categorie: "cuisine", prix: 90, stock: 6 },
  { id: 6, nom: "Crème à l'argan", categorie: "beauté", prix: 60, stock: 0 },
  { id: 7, nom: "Ghassoul", categorie: "beauté", prix: 35, stock: 22 },
  { id: 8, nom: "Huile de figue de Barbarie", categorie: "beauté", prix: 220, stock: 3 }
];

function afficherCatalogue(produits) {
  for (let i = 0; i < produits.length; i++) {
    let p = produits[i];
    console.log(p.id + ". " + p.nom + ": " + p.prix + " DH (" + p.stock + " en stock)");
  }
}

function produitsDisponibles(produits) {
  let resultat = [];
  for (let i = 0; i < produits.length; i++) {
    if (produits[i].stock > 0) {
      resultat.push(produits[i]);
    }
  }
  return resultat;
}

function chercher(produits, mot) {
  let resultat = [];
  let motMin = mot.toLowerCase();
  for (let i = 0; i < produits.length; i++) {
    if (produits[i].nom.toLowerCase().includes(motMin)) {
      resultat.push(produits[i]);
    }
  }
  return resultat;
}

function valeurDuStock(produits) {
  let somme = 0;
  for (let i = 0; i < produits.length; i++) {
    somme = somme + produits[i].prix * produits[i].stock;
  }
  return somme;
}

function plusCher(produits) {
  let max = produits[0];
  for (let i = 1; i < produits.length; i++) {
    if (produits[i].prix > max.prix) {
      max = produits[i];
    }
  }
  return max;
}

function parCategorie(produits, categorie) {
  let liste = [];
  for (let i = 0; i < produits.length; i++) {
    if (produits[i].categorie === categorie) {
      liste.push(produits[i]);
    }
  }
  for (let i = 0; i < liste.length; i++) {
    for (let j = i + 1; j < liste.length; j++) {
      if (liste[j].prix < liste[i].prix) {
        let temp = liste[i];
        liste[i] = liste[j];
        liste[j] = temp;
      }
    }
  }
  let noms = [];
  for (let i = 0; i < liste.length; i++) {
    noms.push(liste[i].nom);
  }
  return noms;
}

function commander(produits, id, quantite) {
  for (let i = 0; i < produits.length; i++) {
    if (produits[i].id === id) {
      if (quantite > produits[i].stock) {
        return "Stock insuffisant";
      } else {
        produits[i].stock = produits[i].stock - quantite;
        let totalCommande = produits[i].prix * quantite;
        return "Commande validée : " + totalCommande + " DH";
      }
    }
  }
  return "Produit introuvable";
}

function rapportJSON(produits) {
  let ruptures = [];
  for (let i = 0; i < produits.length; i++) {
    if (produits[i].stock === 0) {
      ruptures.push(produits[i].nom);
    }
  }
  let rapport = {
    nbProduits: produits.length,
    valeurStock: valeurDuStock(produits),
    ruptures: ruptures
  };
  return JSON.stringify(rapport);
}

afficherCatalogue(produits);
console.log("Disponibles:", produitsDisponibles(produits).length);
console.log("Recherche:", chercher(produits, "ARGAN"));
console.log("Valeur stock:", valeurDuStock(produits));
console.log("Plus cher:", plusCher(produits));
console.log("Cuisine:", parCategorie(produits, "cuisine"));
console.log("Commande 99:", commander(produits, 99, 1));
console.log("Commande 3:", commander(produits, 3, 1));
console.log("Commande 4:", commander(produits, 4, 10));
console.log("Rapport JSON:", rapportJSON(produits));