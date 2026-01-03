import axios from "axios";

// Remplacez par votre clé API et l'ID de votre base de données
const API_KEY = "votre_clé_api_notion";
const DATABASE_ID = "id_de_votre_base_de_données";

// Configuration des en-têtes pour les requêtes
const headers = {
  Authorization: `Bearer ${API_KEY}`,
  "Notion-Version": "2022-06-28",
  "Content-Type": "application/json",
};

// Fonction pour récupérer les entrées d'une base de données
async function queryDatabase(databaseId: string) {
  const url = `https://api.notion.com/v1/databases/${databaseId}/query`;

  try {
    const response = await axios.post(url, {}, { headers });
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la récupération des données :", error);
    throw error;
  }
}

// Exécuter la fonction
(async () => {
  try {
    const data = await queryDatabase(DATABASE_ID);
    console.log("Données récupérées :", data);
  } catch (error) {
    console.error("Une erreur est survenue :", error);
  }
})();
