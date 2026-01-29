import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  name: string;
  url: string;
  imageBack?: string;
  imageFront?: string;
  types?: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

const colorsByType: Record<string, string> = {
  normal: "#A8A77A", // light taupe / beige-gray
  fire: "#EE8130", // bright fiery orange
  water: "#6390F0", // classic water blue
  electric: "#F7D02C", // vibrant yellow
  grass: "#7AC74C", // fresh green
  ice: "#96D9D6", // light cyan / ice blue
  fighting: "#C22E28", // deep red
  poison: "#A33EA1", // purple
  ground: "#E2BF65", // sandy brown
  flying: "#A98FF3", // light purple-blue
  psychic: "#F95587", // hot pink / magenta
  bug: "#A6B91A", // olive / lime green
  rock: "#B6A136", // rocky brown
  ghost: "#735797", // spooky purple
  dragon: "#6F35FC", // deep purple
  dark: "#705746", // very dark brown / blackish
  steel: "#B7B7CE", // metallic gray
  fairy: "#D685AD", // soft pink
};

export default function Index() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  useEffect(() => {
    // fetch pokemon data
    fetchPokemon();
  }, []);

  async function fetchPokemon() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20",
      );
      const data = await response.json();

      const detailedPokemonInfo = await Promise.all(
        data.results.map(async (poke: Pokemon) => {
          const res = await fetch(poke.url);
          const details = await res.json();
          return {
            name: poke.name,
            imageBack: details.sprites.back_default,
            imageFront: details.sprites.front_default,
            types: details.types,
          };
        }),
      );

      setPokemon(detailedPokemonInfo);
    } catch (e) {
      console.log("Failed to fetch pokemon data", e);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 20,
      }}
    >
      {pokemon.map((pokemon) => (
        <Link
          key={pokemon.name}
          href={{
            pathname: "/details",
            params: {
              name: pokemon.name,
              type: pokemon.types?.[0]?.type.name,
              color:
                colorsByType[pokemon.types?.[0]?.type.name || "normal"] + "50",
            },
          }}
          style={{
            // @ts-ignore
            backgroundColor: colorsByType[pokemon.types?.[0]?.type.name] + 50,
            padding: 16,
            borderRadius: 8,
            alignItems: "center",
            gap: 8,
          }}
        >
          <View>
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>{pokemon.types?.[0]?.type.name}</Text>
            <View style={{ flexDirection: "row" }}>
              <Image
                source={{
                  uri: pokemon.imageFront,
                }}
                style={{
                  width: 150,
                  height: 150,
                }}
              />
              <Image
                source={{
                  uri: pokemon.imageBack,
                }}
                style={{
                  width: 150,
                  height: 150,
                }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#555",
    textAlign: "center",
  },
});
