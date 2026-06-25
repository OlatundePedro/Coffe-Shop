import { Ionicons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { coffeeData } from "../../components/coffeeData";

const categories = ["All Coffee", "Machiato", "Latte", "Americano"];

const Home = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All Coffee");
  const [search, setSearch] = useState("");

  const renderCoffeeItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.cardImage} />
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingText}>★ {item.rating}</Text>
      </View>

      {/* Heart icon — navigates to Details */}
      <TouchableOpacity
        style={styles.heartButton}
        onPress={() =>
          router.push({
            pathname: "/details",
            params: {
              id: item.id,
              name: item.name,
              subtitle: item.subtitle,
              price: item.price,
              rating: item.rating,
            },
          })
        }
      >
        <Ionicons name="heart-outline" size={20} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.cardName}>{item.name}</Text>
      <Text style={styles.cardSubtilte}>{item.subtitle}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.cardPrice}>$ {item.price.toFixed(2)}</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={["#111111", "#313131"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.locationLabel}>Location</Text>
        <TouchableOpacity>
          <Text style={styles.locationValue}>
            Bilzen, Tanjungbalai{" "}
            <Ionicons name="chevron-down" size={18} color="#999" />
          </Text>
        </TouchableOpacity>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>
              <Feather name="search" size={24} color="white" />
            </Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search coffee"
              placeholderTextColor="#999"
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterIcon}>☰</Text>
          </TouchableOpacity>
        </View>

        {/* Promo Banner */}
        <ImageBackground
          style={styles.promoBanner}
          imageStyle={styles.promoBannerImage}
          source={require("../../assets/images/1782122078460.png")}
        >
          <View style={styles.promoTag}>
            <TouchableOpacity>
              <Text style={styles.promoTagText}>Promo</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </LinearGradient>

      <FlatList
        data={coffeeData}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderCoffeeItem}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <FlatList
            data={categories}
            horizontal
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryChip,
                  selectedCategory === item && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === item && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: -40,
    paddingBottom: -30,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
    height: 285,
  },
  locationLabel: {
    color: "#A2A2A2",
    fontSize: 14,
    marginTop: 50,
  },
  locationValue: {
    color: "#D8D8D8",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 4,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2A2A2A",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
    color: "#999",
  },
  searchInput: {
    flex: 1,
    color: "#fff",
    fontSize: 14,
  },
  filterButton: {
    backgroundColor: "#C67C4E",
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  filterIcon: {
    color: "#fff",
    fontSize: 20,
  },
  promoBanner: {
    borderRadius: 16,
    marginTop: 30,
    marginBottom: -40,
    padding: 20,
    height: 180,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  promoTag: {
    backgroundColor: "#ED5151",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
    position: "absolute",
    top: 14,
    left: 14,
  },
  promoTagText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
  categoryList: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
    gap: 10,
  },
  categoryChip: {
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#F2F2F2",
  },
  categoryChipActive: {
    backgroundColor: "#C67C4E",
  },
  categoryText: {
    color: "#555",
    fontSize: 14,
    fontWeight: "600",
  },
  categoryTextActive: {
    color: "#fff",
  },
  listContent: {
    paddingBottom: 30,
    paddingTop: 100,
  },
  row: {
    paddingHorizontal: 20,
    justifyContent: "space-between",
  },
  card: {
    width: "47%",
    marginTop: 20,
  },
  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 16,
  },
  ratingBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  ratingText: {
    color: "#FFD700",
    fontSize: 12,
    fontWeight: "600",
  },
  heartButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  cardName: {
    fontSize: 18,
    fontWeight: "800",
    marginTop: 10,
    color: "#222",
  },
  cardSubtilte: {
    fontSize: 14,
    fontWeight: "800",
    marginTop: 10,
    color: "#A2A2A2",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
  },
  addButton: {
    backgroundColor: "#C67C4E",
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Home;
