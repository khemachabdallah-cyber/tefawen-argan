let produits = [
  { id: 1, nom: "Huile d'argan cosmétique", prix: 150, stock: 12, categorie: "Huile", image: "images/huile.jpg", description: "Huile cosmétique 100 ml" },
  { id: 2, nom: "Huile d'argan alimentaire", prix: 130, stock: 8, categorie: "Huile", image: "images/huile.jpg", description: "Huile alimentaire" },
  { id: 3, nom: "Amlou", prix: 90, stock: 0, categorie: "Alimentaire", image: "images/amande.jpg", description: "Amlou traditionnel" },
  { id: 4, nom: "Crème à l'argan", prix: 110, stock: 5, categorie: "Cosmétique", image: "images/huile.jpg", description: "Crème visage" },
  { id: 5, nom: "Savon à l'argan", prix: 25, stock: 40, categorie: "Cosmétique", image: "images/huile.jpg", description: "Savon doux" },
  { id: 6, nom: "Eau de rose", prix: 45, stock: 20, categorie: "Cosmétique", image: "images/huile.jpg", description: "Eau de rose" },
  { id: 7, nom: "Miel d'argan", prix: 120, stock: 7, categorie: "Alimentaire", image: "images/huile.jpg", description: "Miel naturel" },
  { id: 8, nom: "Coffret Tifaouine", prix: 250, stock: 3, categorie: "Coffret", image: "images/huile.jpg", description: "Coffret cadeau" }
];

function afficherCatalogue(produits) {
  for (let p of produits) {
    console.log(p.id + " - " + p.nom + " : " + p.prix + " DH, stock : " + p.stock);
  }
}

function produitsDisponibles(produits) {
  return produits.filter(p => p.stock > 0);
}

function chercher(produits, mot) {
  mot = mot.toLowerCase();
  return produits.filter(p => p.nom.toLowerCase().includes(mot));
}

function valeurStock(produits) {
  let total = 0;
  for (let p of produits) {
    total = total + (p.prix * p.stock);
  }
  return total;
}

function produitLePlusCher(produits) {
  let max = produits[0];
  for (let p of produits) {
    if (p.prix > max.prix) max = p;
  }
  return max;
}

function filtrerParCategorie(produits, categorie) {
  return produits.filter(p => p.categorie === categorie);
}

function commander(produits, id, quantite) {
  let produit = produits.find(p => p.id === id);
  if (!produit) return "Produit introuvable";
  if (quantite > produit.stock) return "Stock insuffisant";
  produit.stock = produit.stock - quantite;
  let total = produit.prix * quantite;
  return "Commande validée : " + total + " DH";
}

function rapportJSON(produits) {
  let objet = {
    nbProduits: produits.length,
    valeurStock: valeurStock(produits),
    ruptures: produits.filter(p => p.stock === 0).map(p => p.nom)
  };
  return JSON.stringify(objet);
}

afficherCatalogue(produits);
console.log("Disponibles :", produitsDisponibles(produits).length);
console.log("Recherche :", chercher(produits, "ARGAN"));
console.log("Valeur stock :", valeurStock(produits));
console.log("Plus cher :", produitLePlusCher(produits).nom);
console.log("Huile :", filtrerParCategorie(produits, "Huile").length);
console.log(commander(produits, 99, 1));
console.log(commander(produits, 3, 1));
console.log(commander(produits, 4, 10));
console.log(rapportJSON(produits));