import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function DashboardScreen({ navigation }) {
  return (
    <LinearGradient colors={["#f9b3b3", "#e36b6b"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
     
        <View style={styles.header}>
          <Ionicons name="menu" size={28} color="#000" />
          <Ionicons name="person-circle-outline" size={32} color="#000" />
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View>
            <Text style={styles.name}>ANGELA:</Text>
            <Text style={styles.subtitle}>THIS IS THE MAIN PAGE</Text>
          </View>
          <Image
            source={require("../assets/cute-cat.png")} // replace with your cat image
            style={styles.avatar}
            resizeMode="contain"
          />
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button}
          onPress={() => navigation.navigate("Medication")}>
            <Ionicons name="medkit-outline" size={28} color="#000" />
            <Text style={styles.buttonText}>MEDICATIONS</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}
          onPress={() => navigation.navigate("Vitamins")}>
            <Ionicons name="fitness-outline" size={28} color="#000" />
            <Text style={styles.buttonText}>VITAMINS</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}
          onPress={() => navigation.navigate("HealthProcts")}>
            <Ionicons name="heart-outline" size={28} color="#000" />
            <Text style={styles.buttonText}>HEALTH PRODUCT</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  profileSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    fontFamily: "Gill Sans Nova Cond Ultra Bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#333",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 15,
    backgroundColor: "#fff",
  },
  buttonContainer: {
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#b3f1f1",
    width: "85%",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
    color: "#000",
  },
});
