import { StyleSheet, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MapScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    const askPermission = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const position = await Location.getCurrentPositionAsync();
        console.log(position);
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });
        setIsLoading(false);
      } else {
        alert("Vous avez refusé la permission");
      }
    };
    askPermission();
  }, []);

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
        />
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
