import { Ionicons } from "@expo/vector-icons";
import Foundation from "@expo/vector-icons/Foundation";
import { useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const TabBar = ({ active = "home" }) => {
  const router = useRouter();

  const goToHome = () => router.push("/home");
  const goToDetails = () => router.push("/details");
  const goToOrder = () => router.push("/order");
  const goToTrack = () => router.push("/track");

  return (
    <View style={styles.tabBar}>
      <TouchableOpacity style={styles.tabItem} onPress={goToHome}>
        <Foundation
          name="home"
          size={30}
          color={active === "home" ? "#C67C4E" : "#999"}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabItem} onPress={goToDetails}>
        <Ionicons
          name="heart-outline"
          size={30}
          color={active === "details" ? "#C67C4E" : "#999"}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabItem} onPress={goToOrder}>
        <Ionicons
          name="bag-outline"
          size={30}
          color={active === "order" ? "#C67C4E" : "#999"}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabItem} onPress={goToTrack}>
        <Ionicons
          name="notifications-outline"
          size={30}
          color={active === "track" ? "#C67C4E" : "#999"}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    marginBottom: 5,
    paddingHorizontal: 10,
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default TabBar;
