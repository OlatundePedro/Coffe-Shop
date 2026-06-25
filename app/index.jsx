import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../components/button";

const { height, width } = Dimensions.get("screen");

const Index = () => {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/Coffehome.png")}
      style={styles.background}
    >
      <LinearGradient
        colors={["#00000000", "#00000026", "#000000A6", "#000000F2"]}
        locations={[0, 0.25, 0.6, 1]}
        style={styles.overlay}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.content}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>
              Fall in Love with {"\n"}Coffee in Blissful {"\n"}Delight!
            </Text>
            <Text style={styles.subText}>
              Welcome to our cozy coffee corner, where {"\n"} every cup is a
              delightful for you.
            </Text>
          </View>

          <Button label="Get Started" onPress={() => router.push("/home")} />
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 30,
  },
  textContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  title: {
    color: "#fff",
    fontSize: 50,
    textAlign: "center",
    letterSpacing: 0.5,
    height: 144,
    fontWeight: "700",
  },
  subText: {
    color: "#726f6f",
    fontSize: 25,
    textAlign: "center",
    fontWeight: "400",
    marginBottom: 10,
  },
});

export default Index;
