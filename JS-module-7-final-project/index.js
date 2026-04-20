'use strict';

const cakeRecipes = require("./cake-recipes.json");

// Globale variable om opgeslagen recepten op te slaan
let opgeslagenRecepten = [];

// haalt alle unieke auteurs op
// gebruik forEach om elke recept te controleren
const haalAlleAuteurs = (recepten) => {
  const auteurs = [];

  recepten.forEach((recept) => {
    // Voeg auteur toe als het nog niet in lijst staat
    if (!auteurs.includes(recept.Author)) {
      auteurs.push(recept.Author);
    }
  });

  return auteurs;
};

// print receptnamen
// gebruik object destructuring om Name uit recepten te halen
const toonReceptNamen = (recepten) => {
  // Controleert of er recepten zijn
  if (recepten.length === 0) {
    console.log("Geen recepten gevonden.");
    return;
  }

  recepten.forEach(({ Name }) => {
    console.log("- " + Name);
  });
};

// haalt alle recepten van een auteur op
// gebruikt filter method
const haalReceptenVanAuteur = (recepten, auteur) => {
  return recepten.filter((recept) => recept.Author === auteur);
};

// haalt recepten op met een bepaalde ingrediënt
// gebruikt filter en some method
const haalReceptenMetIngrediënt = (recepten, ingrediënt) => {
  return recepten.filter((recept) => {
    // controleer of dit ingrediënt in de ingrediëntenlijst staat
    return recept.Ingredients.some((ing) => ing.includes(ingrediënt));
  });
};

// zoekt één recept op naam
// gebruikt find en includes method
const haalReceptOpNaam = (recepten, naam) => {
  return recepten.find((recept) => recept.Name.includes(naam)) ?? null;
};

// haalt alle ingrediënten uit recepten
// gebruikt reduce om alles in één array te doen
const haalAlleIngrediënten = (recepten) => {
  return recepten.reduce((allIngrediënten, recept) => {
    // Voeg alle ingrediënten van dit recept toe aan de grote lijst
    return allIngrediënten.concat(recept.Ingredients);
  }, []);
};



// Part 2

const displayMenu = () => {
  console.log("\nRecipe Management System Menu:");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe names by Author");
  console.log("3. Show Recipe names by Ingredient");
  console.log("4. Get Recipe by Name");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");
  const choice = prompt("Enter a number (1-5) or 0 to exit: ");
  return parseInt(choice);
}


let choice;

do {
  choice = displayMenu();

  switch (choice) {
    case 1:
      // Toon alle auteurs
      const alleAuteurs = haalAlleAuteurs(cakeRecipes);
      console.log("\n=== Alle receptenschrijvers ===");
      alleAuteurs.forEach((auteur) => {
        console.log("- " + auteur);
      });
      break;

    case 2:
      // Vraag auteur en toon recepten van auteur
      const zoekAuteur = prompt("Welke auteur wil je zoeken? ");
      const receptenVanAuteur = haalReceptenVanAuteur(cakeRecipes, zoekAuteur);
      console.log("\n=== Recepten van " + zoekAuteur + " ===");
      toonReceptNamen(receptenVanAuteur);
      break;

    case 3:
      // Vraag ingrediënt en toon recepten met die ingrediënt
      const zoekIngrediënt = prompt("Welk ingrediënt wil je zoeken? ");
      const receptenMetIngrediënt = haalReceptenMetIngrediënt(
        cakeRecipes,
        zoekIngrediënt
      );
      console.log("\n=== Recepten met " + zoekIngrediënt + " ===");
      toonReceptNamen(receptenMetIngrediënt);
      break;

    case 4:
      // Vraag receptnaam, toon details, optie om ingrediënten op te slaan
      const zoekNaam = prompt("Welk recept wil je zoeken? ");
      const gevondenRecept = haalReceptOpNaam(cakeRecipes, zoekNaam);

      if (gevondenRecept) {
        console.log("\n=== Receptdetails ===");
        console.log("Naam: " + gevondenRecept.Name);
        console.log("Auteur: " + gevondenRecept.Author);
        console.log("Beschrijving: " + gevondenRecept.Description);
        console.log("\nIngrediënten:");
        gevondenRecept.Ingredients.forEach((ing) => {
          console.log("- " + ing);
        });

        // Vraag of ze het recept willen opslaan
        const opslaan = prompt("\nWil je dit recept opslaan? (ja/nee) ");
        if (opslaan.toLowerCase() === "ja") {
          opgeslagenRecepten.push(gevondenRecept);
          console.log("Recept opgeslagen!");
        }
      } else {
        console.log("Recept niet gevonden.");
      }
      break;

    case 5:
      // Toon alle ingrediënten van opgeslagen recepten
      console.log("\n=== Ingrediënten van opgeslagen recepten ===");
      if (opgeslagenRecepten.length === 0) {
        console.log("Je hebt nog geen recepten opgeslagen.");
      } else {
        const alleIngrediënten = haalAlleIngrediënten(opgeslagenRecepten);
        alleIngrediënten.forEach((ing) => {
          console.log("- " + ing);
        });
      }
      break;

    case 0:
      console.log("Tot ziens!");
      break;

    default:
      console.log("Ongeldig invoer. Voer een nummer tussen 0 en 5 in.");
  }
} while (choice !== 0);