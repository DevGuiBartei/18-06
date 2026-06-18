import { use, useEffect, useState } from "react"
import axios from "axios";
import { View, Text, FlatList, StyleSheet, Image } from "react-native"

export default function App() {
  const [character, setCharacter] = useState([]);

  async function fetchCorredor() {
    try {
      const response = await axios.get("https://api.openf1.org/v1/drivers?session_key=latest")
      setCharacter(response.data)
    } catch (error) {
      console.log("Erro ao buscar corredor")
    }
  }

  useEffect(() => {
    fetchCorredor()
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.text}>LISTA DE CORREDORES!</Text>
      <FlatList
        data={character}
        keyExtractor={(item) => String(item.driver_number)}
        renderItem={({ item }) => (
          <View style={[styles.card, {borderColor: `#${item.team_colour}`}]}>
            <Image source={item.headshot_url} style={styles.image} />
            <View>
              <Text style={styles.textOne}>{item.full_name}</Text>
              <Text style={styles.textTwo}>{item.team_name}</Text>
              <Text style={styles.textThree}>{item.broadcast_name}</Text>
            </View>

          </View>
        )}

      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center"
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#0A0F1A",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
    borderTopWidth: 8,
  },

  textOne: {
    fontSize: 19,
    color: "#fff",
    fontWeight: "bold"
  },

   textTwo: {
    fontSize: 18,
    color: "#a59393ff",
  },

   textThree: {
    fontSize: 18,
    color: "#FF6B6B",
    fontWeight: "bold"
  },

  image: {
    width: 200,
    height: 200,
    borderRadius: 15,
  },

  text: {
    fontSize: 25,
    color: "#ffffffff",
    fontWeight: "bold"
  },

})






