import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [userToken, setUserToken] = useState(null);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        const id = await AsyncStorage.getItem("userId");
        if (token && id) {
          setUserToken(token);
          setUserId(id);
          router.replace("/home/rooms");
        }
      } catch (error) {
        console.log("Error retrieving token from AsyncStorage:", error);
      }
    };
    checkToken();
  }, []);

  const authentification = async (token, id) => {
    if (token) {
      await AsyncStorage.setItem("userToken", token);
      await AsyncStorage.setItem("userId", id);
      setUserToken(token);
      setUserId(id);
    } else {
      setUserToken(null);
      setUserId(null);
      await AsyncStorage.removeItem("userToken");
      await AsyncStorage.removeItem("userId");
    }
  };

  return (
    <AuthContext.Provider value={{ userToken, userId, authentification }}>
      {children}
    </AuthContext.Provider>
  );
};
