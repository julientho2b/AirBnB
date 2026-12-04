import { StyleSheet, Text, View, ActivityIndicator, Image } from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import axios from "axios";
import MapView, { Marker } from "react-native-maps";

export default function RoomScreen() {
  const { id } = useLocalSearchParams();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await axios.get(
          `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms/${id}`,
        );
        setData(response.data);
      } catch (error) {
        console.log(error.response.data.error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRoom();
  }, []);

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  const rating = data.ratingValue;
  const tab = [1, 2, 3, 4, 5];
  return (
    <SafeAreaView>
      <View style={styles.header}>
        <Image
          source={require("../../../assets/logo.png")}
          style={{ width: 50, height: 50 }}
        />
      </View>
      <View>
        <Image
          source={{
            uri: "https://a2.muscache.com/im/pictures/a560cdc0-425d-4d7b-ab8a-f98481eeb23f.jpg",
          }}
          style={{
            width: "100%",
            height: 220,
            marginBottom: 20,
          }}
        />
        <Text style={styles.price}>{data.price} €</Text>
        <View style={styles.display}>
          <View style={styles.title}>
            <Text style={{ fontSize: 20 }}>{data.title}</Text>

            <View style={styles.star}>
              <Text>
                {tab.map((element, index) => (index < rating ? "⭐" : "☆"))}
              </Text>
              <Text>{data.reviews} reviews</Text>
            </View>
          </View>

          <Image
            source={{ uri: data.user.account.photo.url }}
            style={{ height: 70, width: 70, borderRadius: 50 }}
          />
        </View>
      </View>
      <Text
        numberOfLines={3}
        style={{ marginHorizontal: 20, marginTop: 10, fontSize: 15 }}
      >
        {data.description}
      </Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 48.857548,
          longitude: 2.351377,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
      >
        <Marker
          coordinate={{
            latitude: data.location[1],
            longitude: data.location[0],
          }}
        ></Marker>
      </MapView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
    marginBottom: 10,
  },
  price: {
    color: "white",
    fontWeight: "bold",
    position: "absolute",
    left: 0,
    bottom: 110,
    backgroundColor: "black",
    height: 50,
    width: 110,
    paddingTop: 10,
    textAlign: "center",
    fontSize: 20,
  },
  display: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  title: {
    justifyContent: "center",
    marginBottom: 10,
    gap: 20,
  },
  star: {
    flexDirection: "row",
    gap: 10,
  },
  map: {
    marginTop: 20,
    width: "100%",
    height: 350,
  },
});
