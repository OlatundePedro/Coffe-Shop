import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { coffeeData } from "../../components/coffeeData";

const sizes = ["S", "M", "L"];

// Default to the first coffee item if no params are passed
const DEFAULT_COFFEE = coffeeData[0];

const Details = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Use params if available, otherwise fall back to the first coffee item
  const id = params.id ?? DEFAULT_COFFEE.id;
  const name = params.name ?? DEFAULT_COFFEE.name;
  const subtitle = params.subtitle ?? DEFAULT_COFFEE.subtitle;
  const price = params.price ?? DEFAULT_COFFEE.price;
  const rating = params.rating ?? DEFAULT_COFFEE.rating;

  const [selectedSize, setSelectedSize] = useState("M");
  const [isFavorite, setIsFavorite] = useState(false);

  const coffee = coffeeData.find((c) => c.id === id) ?? DEFAULT_COFFEE;

  const goToOrder = () =>
    router.push({
      pathname: "/order",
      params: {
        id,
        name,
        subtitle,
        price,
        rating,
      },
    });

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="#222" />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Detail</Text>
        <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={24}
            color={isFavorite ? "#C67C4E" : "#222"}
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Coffee Image */}
        <Image style={styles.coffeeImage} source={coffee.image} />

        {/* Name + Tags Row */}
        <View style={styles.nameRow}>
          <View>
            <Text style={styles.coffeeName}>{name}</Text>
            <Text style={styles.coffeeSubtitle}>{subtitle}</Text>
          </View>
          <View style={styles.tagRow}>
            <View style={styles.tagCircle}>
              <Ionicons name="cafe-outline" size={18} color="#C67C4E" />
            </View>
            <View style={styles.tagCircle}>
              <Ionicons name="leaf-outline" size={18} color="#C67C4E" />
            </View>
            <View style={styles.tagCircle}>
              <Ionicons name="water-outline" size={18} color="#C67C4E" />
            </View>
          </View>
        </View>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={18} color="#FFC107" />
          <Text style={styles.ratingValue}>{rating}</Text>
          <Text style={styles.ratingCount}>(230)</Text>
        </View>

        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          A cappuccino is an approximately 150 ml (5 oz) {"\n"}beverage, with 25
          ml of espresso coffee and {"\n"} 85ml of fresh milk the fo...{" "}
          <Text style={styles.readMore}>Read More</Text>
        </Text>

        {/* Size */}
        <Text style={styles.sectionTitle}>Size</Text>
        <View style={styles.sizeRow}>
          {sizes.map((size) => (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeButton,
                selectedSize === size && styles.sizeButtonActive,
              ]}
              onPress={() => setSelectedSize(size)}
            >
              <Text
                style={[
                  styles.sizeText,
                  selectedSize === size && styles.sizeTextActive,
                ]}
              >
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Price + Buy Now */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>
            $ {parseFloat(price).toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.buyButton}
          onPress={goToOrder}
          activeOpacity={0.8}
        >
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginTop: 20,
  },
  topBarTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#222",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  coffeeImage: {
    width: "100%",
    height: 260,
    borderRadius: 20,
    marginTop: 5,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 20,
  },
  coffeeName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
  },
  coffeeSubtitle: {
    fontSize: 13,
    color: "#999",
    marginTop: 4,
  },
  tagRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  tagCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FBEAE3",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },
  ratingValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
    marginLeft: 6,
  },
  ratingCount: {
    fontSize: 13,
    color: "#999",
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
    marginTop: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 21,
    color: "#999",
    lineHeight: 25,
  },
  readMore: {
    color: "#C67C4E",
    fontWeight: "600",
  },
  sizeRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 10,
  },
  sizeButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    alignItems: "center",
  },
  sizeButtonActive: {
    backgroundColor: "#FBEAE3",
    borderColor: "#C67C4E",
  },
  sizeText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#999",
  },
  sizeTextActive: {
    color: "#C67C4E",
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  priceLabel: {
    fontSize: 25,
    color: "#999",
    marginBottom: 5,
  },
  priceValue: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#C67C4E",
    marginBottom: 25,
  },
  buyButton: {
    backgroundColor: "#C67C4E",
    paddingVertical: 16,
    paddingHorizontal: 75,
    borderRadius: 15,
    marginBottom: 20,
  },
  buyButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
});

export default Details;
