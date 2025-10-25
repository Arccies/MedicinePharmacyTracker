import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");

  const handleReset = () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }
    alert(`A reset link has been sent to ${email}`);
  };

  return (
    // 👇 Gradient: white → light red
    <LinearGradient
      colors={["#ffffff", "#f5a7abff"]}
      locations={[0, 0.15, 1]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
         <Ionicons name="lock-closed-outline" size={100} color="#ffffffff" style={styles.logo} />

          <Text style={styles.title}>Forgot Your Password?</Text>
          <Text style={styles.subtitle}>
            Enter your registered email address and we’ll send you a reset link.
          </Text>
        </View>

        {/* Main white bottom container */}
        <View style={styles.bottomContainer}>
          <View style={styles.form}>
            {/* Email Input */}
            <View style={styles.inputRed}>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#fff"
                style={{ marginRight: 10 }}
              />
              <TextInput
                placeholder="Enter your email"
                placeholderTextColor="#fff"
                style={styles.textInputFlex}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Reset Button */}
            <TouchableOpacity style={styles.button} onPress={handleReset}>
              <Text style={styles.buttonText}>Send Reset Link</Text>
            </TouchableOpacity>

            {/* Back to Login */}
            <TouchableOpacity
              onPress={() => navigation.navigate("Login")}
              style={styles.backContainer}
            >
              <Text style={styles.backText}>Back to Login</Text>
            </TouchableOpacity>

            {/* Terms */}
            <Text style={styles.terms}>
              By continuing, you agree to our Terms and Privacy Policy
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },

  // HEADER
  header: {
    alignItems: "center",
    paddingTop: 120,
    paddingBottom: 70,
  },
  logo: { width: 110, height: 110, marginBottom: 8 },
  title: {
    fontWeight: "bold",
    color: "#ffffffff",
    fontSize: 27,
    textAlign: "center",
  },
  subtitle: {
    color: "#ffffffff",
    fontSize: 17,
    textAlign: "center",
    width: "80%",
    marginTop: 10,
  },

  // BOTTOM CONTAINER
  bottomContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 40,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  form: { width: "90%", alignItems: "center" },
  inputRed: {
    backgroundColor: "#f77c83",
    borderRadius: 25,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  textInputFlex: {
    flex: 1,
    height: 45,
    color: "#fff",
  },
  button: {
    backgroundColor: "#f77c83",
    borderRadius: 25,
    width: "70%",
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  backContainer: { marginBottom: 15 },
  backText: {
    color: "#f77c83",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  terms: {
    marginTop: 10,
    fontSize: 10,
    color: "#777",
    textAlign: "center",
    width: "80%",
  },
});
