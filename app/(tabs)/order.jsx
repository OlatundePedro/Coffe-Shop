import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { coffeeData } from "../../components/coffeeData";

// Default to first coffee if no params passed
const DEFAULT_COFFEE = coffeeData[0];

const Order = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const id = params.id ?? DEFAULT_COFFEE.id;
  const name = params.name ?? DEFAULT_COFFEE.name;
  const subtitle = params.subtitle ?? DEFAULT_COFFEE.subtitle;
  const price = parseFloat(params.price ?? DEFAULT_COFFEE.price);

  // Look up image by id
  const coffee = coffeeData.find((c) => c.id === id) ?? DEFAULT_COFFEE;

  const [deliveryType, setDeliveryType] = useState("deliver");
  const [quantity, setQuantity] = useState(1);

  const [address, setAddress] = useState({
    title: "Jl. Kpg Sutoyo",
    subtitle: "Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai",
  });
  const [tempAddress, setTempAddress] = useState({ ...address });
  const [showAddressModal, setShowAddressModal] = useState(false);

  const [note, setNote] = useState("");
  const [tempNote, setTempNote] = useState("");
  const [showNoteModal, setShowNoteModal] = useState(false);

  const openAddressModal = () => {
    setTempAddress({ ...address });
    setShowAddressModal(true);
  };

  const saveAddress = () => {
    setAddress({ ...tempAddress });
    setShowAddressModal(false);
  };

  const openNoteModal = () => {
    setTempNote(note);
    setShowNoteModal(true);
  };

  const saveNote = () => {
    setNote(tempNote);
    setShowNoteModal(false);
  };

  const deliveryFee = 1.0;
  const total = (price * quantity + deliveryFee).toFixed(2);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="#222" />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Order</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Deliver / Pick Up Toggle */}
        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              deliveryType === "deliver" && styles.toggleButtonActive,
            ]}
            onPress={() => setDeliveryType("deliver")}
          >
            <Text
              style={[
                styles.toggleText,
                deliveryType === "deliver" && styles.toggleTextActive,
              ]}
            >
              Deliver
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              deliveryType === "pickup" && styles.toggleButtonActive,
            ]}
            onPress={() => setDeliveryType("pickup")}
          >
            <Text
              style={[
                styles.toggleText,
                deliveryType === "pickup" && styles.toggleTextActive,
              ]}
            >
              Pick Up
            </Text>
          </TouchableOpacity>
        </View>

        {/* Delivery Address */}
        <Text style={styles.sectionTitle}>Delivery Address</Text>
        <Text style={styles.addressTitle}>{address.title}</Text>
        <Text style={styles.addressSubtitle}>{address.subtitle}</Text>

        <View style={styles.addressActions}>
          <TouchableOpacity
            style={styles.addressChip}
            onPress={openAddressModal}
          >
            <Ionicons name="create-outline" size={14} color="#555" />
            <Text style={styles.addressChipText}>Edit Address</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.addressChip} onPress={openNoteModal}>
            <Ionicons name="document-text-outline" size={14} color="#555" />
            <Text style={styles.addressChipText}>
              {note ? "Edit Note" : "Add Note"}
            </Text>
          </TouchableOpacity>
        </View>

        {note !== "" && (
          <View style={styles.notePreview}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={13}
              color="#C67C4E"
            />
            <Text style={styles.notePreviewText} numberOfLines={2}>
              {note}
            </Text>
          </View>
        )}

        <View style={styles.divider} />

        {/* Item Row — now dynamic */}
        <View style={styles.itemRow}>
          <Image style={styles.itemImage} source={coffee.image} />
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>{name}</Text>
            <Text style={styles.itemSubtitle}>{subtitle}</Text>
          </View>
          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Ionicons name="remove" size={13} color="#000000" />
            </TouchableOpacity>
            <Text style={styles.quantityValue}>{quantity}</Text>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity(quantity + 1)}
            >
              <Ionicons name="add" size={13} color="#000000" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Discount */}
        <TouchableOpacity style={styles.discountRow}>
          <View style={styles.discountLeft}>
            <Ionicons name="pricetag-outline" size={18} color="#E8754A" />
            <Text style={styles.discountText}>1 Discount is Applied</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#999" />
        </TouchableOpacity>

        {/* Payment Summary — now dynamic */}
        <Text style={styles.sectionTitle}>Payment Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Price</Text>
          <Text style={styles.summaryValue}>$ {price.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={styles.strikedPrice}>$2.0 </Text>
            <Text style={styles.summaryValue}> ${deliveryFee.toFixed(1)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Order Button — total now dynamic */}
      <View style={styles.bottomBar}>
        <View style={styles.paymentRow}>
          <View style={styles.paymentLeft}>
            <Ionicons name="wallet-outline" size={23} color="#C67C4E" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.paymentLabel}>Cash/Wallet</Text>
              <Text style={styles.paymentValue}>$ {total}</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Ionicons name="chevron-down" size={18} color="#999" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.orderButton}
          activeOpacity={0.8}
          onPress={() => router.push("/track")}
        >
          <Text style={styles.orderButtonText}>Order</Text>
        </TouchableOpacity>
      </View>

      {/* Edit Address Modal */}
      <Modal visible={showAddressModal} animationType="slide" transparent>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Edit Address</Text>

            <Text style={styles.inputLabel}>Street / Area Name</Text>
            <TextInput
              style={styles.input}
              value={tempAddress.title}
              onChangeText={(val) =>
                setTempAddress((prev) => ({ ...prev, title: val }))
              }
              placeholder="e.g. Jl. Kpg Sutoyo"
              placeholderTextColor="#bbb"
            />

            <Text style={styles.inputLabel}>Full Address</Text>
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              value={tempAddress.subtitle}
              onChangeText={(val) =>
                setTempAddress((prev) => ({ ...prev, subtitle: val }))
              }
              placeholder="e.g. No. 620, Bilzen, Tanjungbalai"
              placeholderTextColor="#bbb"
              multiline
              numberOfLines={3}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowAddressModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={saveAddress}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Add / Edit Note Modal */}
      <Modal visible={showNoteModal} animationType="slide" transparent>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>
              {note ? "Edit Note" : "Add Note"}
            </Text>

            <Text style={styles.inputLabel}>Note for the store / rider</Text>
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              value={tempNote}
              onChangeText={setTempNote}
              placeholder="e.g. Extra hot, no sugar, leave at door…"
              placeholderTextColor="#bbb"
              multiline
              numberOfLines={4}
              autoFocus
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowNoteModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={saveNote}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    fontWeight: "600",
    color: "#222",
  },
  scrollContent: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  toggleRow: {
    flexDirection: "row",
    backgroundColor: "#F2F2F2",
    borderRadius: 13,
    padding: 4,
    marginBottom: 15,
    marginTop: 10,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 13,
    alignItems: "center",
  },
  toggleButtonActive: {
    backgroundColor: "#C67C4E",
  },
  toggleText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#999",
  },
  toggleTextActive: {
    color: "#fff",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
    marginTop: 16,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    marginTop: 5,
  },
  addressSubtitle: {
    fontSize: 14,
    color: "#999",
    marginTop: 7,
  },
  addressActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  addressChip: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#696868",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
  },
  addressChipText: {
    fontSize: 15,
    color: "#444343",
    fontWeight: "500",
  },
  notePreview: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
    marginTop: 10,
    backgroundColor: "#FFF8F2",
    borderRadius: 8,
    padding: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#C67C4E",
  },
  notePreviewText: {
    fontSize: 13,
    color: "#555",
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 20,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 20,
    fontWeight: "600",
    color: "#222",
  },
  itemSubtitle: {
    fontSize: 16,
    color: "#999",
    marginTop: 2,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e6e1e1",
    alignItems: "center",
    justifyContent: "center",
  },
  quantityValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },
  discountRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#eee",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 20,
  },
  discountLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  discountText: {
    fontSize: 20,
    color: "#222",
    fontWeight: "800",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 18,
    color: "#999",
  },
  summaryValue: {
    fontSize: 16,
    color: "#222",
    fontWeight: "600",
  },
  strikedPrice: {
    fontSize: 16,
    color: "#bbb",
    textDecorationLine: "line-through",
  },
  paymentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
  },
  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  paymentLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    marginBottom: 5,
  },
  paymentValue: {
    fontSize: 15,
    color: "#C67C4E",
    marginBottom: 15,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    marginBottom: 15,
  },
  orderButton: {
    backgroundColor: "#C67C4E",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  orderButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: "#ddd",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 13,
    color: "#666",
    marginBottom: 6,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#222",
    marginBottom: 14,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 6,
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 30,
    paddingVertical: 13,
    alignItems: "center",
  },
  cancelBtnText: {
    fontSize: 15,
    color: "#555",
    fontWeight: "600",
  },
  saveBtn: {
    flex: 1,
    backgroundColor: "#C67C4E",
    borderRadius: 30,
    paddingVertical: 13,
    alignItems: "center",
  },
  saveBtnText: {
    fontSize: 15,
    color: "#fff",
    fontWeight: "700",
  },
});

export default Order;
