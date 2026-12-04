import { AuthContextProvider } from "../context/AuthContext";
import RootNavigation from "../navigation/RootNavigator";

export default function RootLayout() {
  return (
    <AuthContextProvider>
      <RootNavigation />
    </AuthContextProvider>
  );
}
