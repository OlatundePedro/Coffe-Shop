import { Ionicons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

const Track = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Map Area */}
      <View style={styles.mapArea}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.mapImage}
          initialRegion={{
            latitude: -6.2088, // any coordinates you want
            longitude: 106.8456,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          scrollEnabled={false} // optional: locks the map
          zoomEnabled={true}
        >
          {/* Single delivery pin */}
          <Marker
            coordinate={{ latitude: -6.2088, longitude: 106.8456 }}
            title="Delivery Location"
            description="Jl. Kpg Sutoyo"
            pinColor="#E8754A"
          />
        </MapView>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={22} color="#222" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.locationButton}>
          <Ionicons name="locate-outline" size={20} color="#222" />
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet — unchanged */}
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.timeLeft}>10 minutes left</Text>
        <Text style={styles.deliverySubtitle}>
          Delivery to <Text style={styles.boldText}>Jl. Kpg Sutoyo</Text>
        </Text>
        <View style={styles.progressRow}>
          <View style={[styles.progressBar, styles.progressActive]} />
          <View style={[styles.progressBar, styles.progressActive]} />
          <View style={[styles.progressBar, styles.progressActive]} />
          <View style={styles.progressBar} />
        </View>
        <View style={styles.statusCard}>
          <View style={styles.statusIcon}>
            <Ionicons name="bicycle-outline" size={22} color="#C67C4E" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.statusTitle}>Delivered your order</Text>
            <Text style={styles.statusSubtitle}>
              We will deliver your goods to you in the shortest possible time
            </Text>
          </View>
        </View>
        <View style={styles.courierRow}>
          <Image
            source={require("../../assets/images/Profileimage.png")}
            style={styles.courierAvatar}
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.courierName}>Brooklyn Simmons</Text>
            <Text style={styles.courierRole}>Personal Courier</Text>
          </View>
          <TouchableOpacity style={styles.callButton}>
            <Feather name="phone-call" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// styles unchanged from your original
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  mapArea: { height: "60%", backgroundColor: "#EFEFEF" },
  mapImage: { width: "100%", height: "110%" },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    marginTop: 10,
  },
  locationButton: {
    position: "absolute",
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    marginTop: 10,
  },
  sheet: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -5,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#ddd",
    alignSelf: "center",
    marginBottom: 16,
  },
  timeLeft: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
  },
  deliverySubtitle: {
    fontSize: 13,
    color: "#999",
    textAlign: "center",
    marginTop: 4,
  },
  boldText: { color: "#222", fontWeight: "600" },
  progressRow: { flexDirection: "row", gap: 6, marginTop: 20 },
  progressBar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: "#eee" },
  progressActive: { backgroundColor: "#2ECC71" },
  statusCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
  },
  statusIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#FBEAE3",
    alignItems: "center",
    justifyContent: "center",
  },
  statusTitle: { fontSize: 19, fontWeight: "600", color: "#222" },
  statusSubtitle: { fontSize: 18, color: "#999", marginTop: 8 },
  courierRow: { flexDirection: "row", alignItems: "center", marginTop: 20 },
  courierAvatar: { width: 48, height: 48, borderRadius: 10 },
  courierName: { fontSize: 19, fontWeight: "600", color: "#222" },
  courierRole: { fontSize: 16, color: "#999", marginTop: 2 },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Track;
