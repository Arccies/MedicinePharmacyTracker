import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function HealthProductScreen() {
  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [healthProducts, setHealthProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load saved products
  useEffect(() => {
    const loadProducts = async () => {
      const saved = await AsyncStorage.getItem("healthProducts");
      if (saved) setHealthProducts(JSON.parse(saved));
    };
    loadProducts();
  }, []);

  // Save products whenever list changes
  useEffect(() => {
    AsyncStorage.setItem("healthProducts", JSON.stringify(healthProducts));
  }, [healthProducts]);

  const productData = {
    "Personal care products": [
      "Dove – Moisturizing Body Wash",
      "Colgate – Toothpaste",
      "Head & Shoulders – Shampoo",
      "Nivea – Body Lotion",
      "Vaseline – Petroleum Jelly",
    ],
    "Health Protection products": [
      "3M – N95 Face Mask",
      "Purell – Hand Sanitizer",
      "Dettol – Disinfectant Spray",
      "Omron – Digital Thermometer",
      "Lysol – Disinfecting Wipes",
    ],
    "Personal skin care products": [
      "Cetaphil – Gentle Skin Cleanser",
      "Neutrogena – Hydro Boost Water Gel",
      "The Ordinary – Niacinamide Serum",
      "Olay – Regenerist Cream",
      "L’Oréal Paris – Revitalift Serum",
    ],
    "Hygiene products": [
      "Safeguard – Antibacterial Soap",
      "Modess – Sanitary Napkins",
      "Close-Up – Toothpaste",
      "Palmolive – Bath Soap",
      "Gillette – Shaving Razor",
    ],
  };

  const handleSave = () => {
    if (!selectedCategory || !selectedProduct || !quantity) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const newItem = {
      category: selectedCategory,
      name: selectedProduct,
      quantity,
    };

    if (editIndex !== null) {
      const updated = [...healthProducts];
      updated[editIndex] = newItem;
      setHealthProducts(updated);
      setEditIndex(null);
    } else {
      setHealthProducts([...healthProducts, newItem]);
    }

    setModalVisible(false);
    resetForm();
  };

  const resetForm = () => {
    setSelectedCategory("");
    setSelectedProduct("");
    setQuantity("");
    setEditIndex(null);
  };

  const handleEdit = (index) => {
    const product = healthProducts[index];
    setSelectedCategory(product.category);
    setSelectedProduct(product.name);
    setQuantity(product.quantity);
    setEditIndex(index);
    setModalVisible(true);
  };

  const handleDelete = (index) => {
    Alert.alert("Delete", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const updated = [...healthProducts];
          updated.splice(index, 1);
          setHealthProducts(updated);
        },
      },
    ]);
  };

  return (
    <LinearGradient colors={["#f9b3b3", "#e36b6b"]} style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.header}>Health Products</Text>

      {healthProducts.length === 0 ? (
        <Text style={styles.emptyText}>No products added yet.</Text>
      ) : (
        <FlatList
          data={healthProducts}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text>Category: {item.category}</Text>
                <Text>Quantity: {item.quantity}</Text>
              </View>
              <View style={styles.cardButtons}>
                <TouchableOpacity onPress={() => handleEdit(index)}>
                  <Ionicons name="create-outline" size={22} color="#007bff" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(index)}>
                  <Ionicons name="trash-outline" size={22} color="#ff4d6d" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          resetForm();
          setModalVisible(true);
        }}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={modalVisible} animationType="fade" transparent>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={["#ffffff", "#ffffff"]}
            style={styles.modalContent}
          >
            <Text style={styles.modalTitle}>
              {editIndex !== null ? "Edit Product" : "Add New Product"}
            </Text>

            <ScrollView>
              <Text style={styles.label}>Category:</Text>
              <Picker
                selectedValue={selectedCategory}
                style={styles.picker}
                onValueChange={(value) => {
                  setSelectedCategory(value);
                  setSelectedProduct("");
                }}
              >
                <Picker.Item label="Select Category" value="" />
                {Object.keys(productData).map((category) => (
                  <Picker.Item key={category} label={category} value={category} />
                ))}
              </Picker>

              {selectedCategory ? (
                <>
                  <Text style={styles.label}>Product:</Text>
                  <Picker
                    selectedValue={selectedProduct}
                    style={styles.picker}
                    onValueChange={(value) => setSelectedProduct(value)}
                  >
                    <Picker.Item label="Select Product" value="" />
                    {productData[selectedCategory].map((product, i) => (
                      <Picker.Item key={i} label={product} value={product} />
                    ))}
                  </Picker>
                </>
              ) : null}

              <TextInput
                placeholder="Quantity"
                style={styles.input}
                value={quantity}
                onChangeText={(text) => setQuantity(text.replace(/[^0-9]/g, ""))}
                keyboardType="numeric"
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#f77c83" }]}
                  onPress={handleSave}
                >
                  <Text style={styles.modalButtonText}>
                    {editIndex !== null ? "Update" : "Save"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                  onPress={() => {
                    setModalVisible(false);
                    resetForm();
                  }}
                >
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </LinearGradient>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 8,
    borderRadius: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
    marginTop: 50,
    marginBottom: 20,
  },
  emptyText: { textAlign: "center", color: "#fff" },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 3,
  },
  itemTitle: { fontWeight: "bold", fontSize: 16, color: "#333" },
  cardButtons: {
    justifyContent: "space-around",
    alignItems: "center",
    marginLeft: 10,
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#f77c83",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    margin: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#f77c83",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  label: { marginBottom: 5, color: "#f77c83" },
  picker: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
  },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  modalButton: {
    flex: 1,
    margin: 5,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
