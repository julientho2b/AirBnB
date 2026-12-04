import { StyleSheet, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";

export default function MapScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [coords, setCoords] = useState(null);
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const askPermission = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const position = await Location.getCurrentPositionAsync();
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });
        setIsLoading(false);
      } else {
        alert("Vous avez refusé la permission");
      }
    };
    askPermission();
  }, []);

  useEffect(() => {
    const aroundMe = async () => {
      const response = await axios.get(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms/around",
        {
          params: {
            latitude: coords.latitude,
            longitude: coords.longitude,
          },
        },
      );
      setRooms(response.data);
    };
    if (coords) {
      aroundMe();
    }
  }, [coords]);

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
      {isLoading ? (
        <ActivityIndicator />
      ) : (
        <MapView
          initialRegion={{
            latitude: coords.latitude,
            longitude: coords.longitude,
            latitudeDelta: 0.2,
            longitudeDelta: 0.2,
          }}
          showsUserLocation={true}
          style={styles.map}
        >
          {}
          {rooms.map((room) => (
            <Marker
              key={room._id}
              coordinate={{
                latitude: room.location[1],
                longitude: room.location[0],
              }}
              title={room.title}
              description={room.description}
            />
          ))}
        </MapView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: "100%",
  },
});
