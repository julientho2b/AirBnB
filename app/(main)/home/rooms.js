import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function RoomsScreen() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const fetchRooms = async () => {
    try {
      const response = await axios.get(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms",
      );
      setData(response.data);
    } catch (error) {
      console.log(error.response.data.error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }
  return (
    <SafeAreaView>
      <View style={styles.header}>
        <Image
          source={require("../../../assets/logo.png")}
          style={{ width: 50, height: 50 }}
        />
      </View>
      <FlatList
        data={data}
        renderItem={({ item, index }) => {
          const rating = item.ratingValue;
          const tab = [1, 2, 3, 4, 5];

          return (
            <View style={styles.roomContainer}>
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "home/room",
                    params: { id: item._id },
                  })
                }
              >
                <Image
                  source={{
                    uri:
                      index < 4
                        ? data[1].photos[index].url
                        : data[3].photos[0].url,
                  }}
                  style={{
                    width: "100%",
                    height: 200,
                    marginBottom: 20,
                    cursor: "pointer",
                  }}
                />
              </TouchableOpacity>
              <Text style={styles.price}>{item.price} €</Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ justifyContent: "space-between", width: "80%" }}>
                  <Text style={styles.textTitle} numberOfLines={1}>
                    {item.title}
                  </Text>

                  <Text style={styles.textRating}>
                    {tab.map((element, index) => (index < rating ? "⭐" : "☆"))}
                    <Text>{item.reviews} reviews</Text>
                  </Text>
                </View>
                <Image
                  source={{
                    uri: item.user.account.photo.url,
                  }}
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 50,
                  }}
                />
              </View>
            </View>
          );
        }}
        style={styles.list}
        contentContainerStyle={styles.contentContainer}
        keyExtractor={(item) => {
          return item._id;
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    borderBottomColor: "lightgrey",
    borderBottomWidth: 1,
    marginHorizontal: 10,
  },
  textColor: {
    color: "white",
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  text: {
    color: "black",
  },
  price: {
    color: "white",
    fontWeight: "bold",
    position: "absolute",
    left: 10,
    bottom: 90,
    backgroundColor: "black",
    height: 50,
    width: 70,
    paddingTop: 15,
    textAlign: "center",
  },
  roomContainer: {
    margin: 10,
    padding: 10,
    borderRadius: 5,
    borderBottomColor: "lightgrey",
    borderBottomWidth: 1,
  },
  textTitle: {
    fontSize: 19,
    fontWeight: "500",
  },
});
