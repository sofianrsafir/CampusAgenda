import React from "react";
import { View,Text,FlatList,StyleSheet,} from "react-native";
type Evenement = {
  id: string;
  titre: string;
  categorie: string;
  capacite: number;
  inscrits: number;
};
const evenements: Evenement[] = [
  {id: "E01",titre: "Atelier React",categorie: "Atelier",capacite: 25,inscrits: 25, },
  {id: "E02",titre: "Conférence IA",categorie: "Conférence",capacite: 70,inscrits: 52,},
  {id: "E03",titre: "Sécurité mobile", categorie: "Atelier",capacite: 20, inscrits: 17,},
  {id: "E04",titre: "Design UI", categorie: "Atelier", capacite: 18,inscrits: 9,},
  {id: "E05",titre: "Forum projets",categorie: "Rencontre", capacite: 50, inscrits: 49, },
  {id: "E06",titre: "Découverte Git",categorie: "Atelier", capacite: 24, inscrits: 24,},
];
function placesRestantes(e: Evenement): number {
  return Math.max(0, e.capacite - e.inscrits);
}
function statutEvenement(e: Evenement): string {
  const places = placesRestantes(e);
  if (places === 0) {
    return "Complet";
  } else if (places <= 3) {
    return "Presque complet";
  } else {
    return "Ouvert";
  }
}
type BadgeEtatProps = {
  statut: string;
};
function BadgeEtat({ statut }: BadgeEtatProps) {
  let couleur = "#DCFCE7";
  if (statut === "Complet") {
    couleur = "#FECACA";
  } else if (statut === "Presque complet") {
    couleur = "#FED7AA";
  }
  return (
    <View style={[styles.badge, { backgroundColor: couleur }]}>
      <Text>{statut}</Text>
    </View>
  );
}
type CarteEvenementProps = {
  evenement: Evenement;
};
function CarteEvenement({ evenement }: CarteEvenementProps) {
  const places = placesRestantes(evenement);
  const statut = statutEvenement(evenement);
  
  return (
    <View style={styles.carte}>
      <Text style={styles.titre}>
        {evenement.titre}
      </Text>
      <Text>
        Catégorie : {evenement.categorie}
      </Text>
      <Text>
        {places} places restantes
      </Text>
      <BadgeEtat statut={statut} />
    </View>
  );
}
type BlocStatistiqueProps = {
  libelle: string;
  nombre: number;
};
function BlocStatistique({
  libelle,
  nombre,
}: BlocStatistiqueProps) {
  return (
    <View style={styles.statistique}>
      <Text style={styles.nombre}>{nombre}</Text>
      <Text>{libelle}</Text>
    </View>
  );
}
const mode: 'tous' | 'ateliers' = 'ateliers';

const evenementsAffiches = mode === 'tous'
  ? evenements
  : evenements.filter(e => e.categorie === 'Atelier' && placesRestantes(e) > 0);
  
const totalEvenements = evenements.length;
const evenementsComplets = evenements.filter(
  (e) => placesRestantes(e) === 0
).length;
const evenementsDisponibles = evenements.filter(
  (e) => placesRestantes(e) > 0
).length;
const totalPlaces = evenements.reduce(
  (total, e) => total + placesRestantes(e),
  0
);
const ateliersDisponibles = evenements.filter(
  (e) => e.categorie === "Atelier" && placesRestantes(e) > 0
);

export default function App() {
  return (
    <View style={styles.container}>
      <FlatList
        data={evenements}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteEvenement evenement={item} />
        )}
        ListHeaderComponent={
          <View>
            <View style={styles.entete}>
              <Text style={styles.appName}>
                CampusAgenda
              </Text>
              <Text style={styles.sousTitre}>
                Événements du campus
              </Text>
            </View>
            <View style={styles.statistiques}>
              <BlocStatistique
                libelle="Événements"
                nombre={totalEvenements}
              />
              <BlocStatistique
                libelle="Places restantes"
                nombre={totalPlaces}
              />
            </View>
            <View style={styles.statistiques}>
              <BlocStatistique
                libelle="Événements complets"
                nombre={evenementsComplets}
              />
              <BlocStatistique
                libelle="Événements disponibles"
                nombre={evenementsDisponibles}
              />
            </View>
            <Text style={styles.modeTitre}>
              Tous les événements
            </Text>

          </View>
        }
        ListEmptyComponent={
          <Text style={styles.messageVide}>
            Aucun événement disponible.
          </Text>
        }
        contentContainerStyle={styles.liste}
      />

    </View>
  );
}
const styles = StyleSheet.create({
  badge: {
    padding: 8,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 8,
  },

  carte: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },

  titre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#003796",
    marginBottom: 8,
  },

  statistique: {
    backgroundColor: "#E8F0FE",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    flex: 1,
  },
  container: {
  flex: 1,
  backgroundColor: "#F2F7FD",
},

entete: {
  backgroundColor: "#003796",
  padding: 20,
  borderRadius: 15,
  marginBottom: 15,
},

appName: {
  fontSize: 26,
  fontWeight: "bold",
  color: "#FFFFFF",
},

sousTitre: {
  fontSize: 15,
  color: "#FFFFFF",
  marginTop: 5,
},

statistiques: {
  flexDirection: "row",
  gap: 10,
  marginBottom: 10,
},

modeTitre: {
  fontSize: 20,
  fontWeight: "bold",
  color: "#003796",
  marginTop: 20,
  marginBottom: 10,
},

messageVide: {
  textAlign: "center",
  padding: 20,
  color: "#666666",
},

liste: {
  padding: 15,
},

  nombre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#003796",
  },
});