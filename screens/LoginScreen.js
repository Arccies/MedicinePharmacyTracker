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

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    alert(`Welcome back, ${email}`);
  };

  return (
    // 👇 Gradient: white → light red
    <LinearGradient
       colors={["#ffffff", "#f5a7abff", ]}
  locations={[0, 0.15, 1]} // white covers only ~5%
  start={{ x: 0.5, y: 0 }}
  end={{ x: 0.5, y: 1 }}
  style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header with logo */}
        <View style={styles.header}>
          <Image
            source={require("../assets/logo.png")} 
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Medicine Inventory and Tracking</Text>
          <Text style={styles.subtitle}>
            MEDICINE SUPPLIES AND EXPIRATION APP
          </Text>
        </View>

        {/* Main white bottom container */}
        <View style={styles.bottomContainer}>
          <View style={styles.form}>
            {/* Gmail input */}
            <View style={styles.inputRed}>
              <TextInput
                placeholder="enter your @Gmail or phone"
                placeholderTextColor="#fff"
                style={styles.textInput}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password input */}
            <View style={styles.inputGreen}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#6b7b6f"
                style={{ marginLeft: 10 }}
              />
              <TextInput
                placeholder="Enter password"
                placeholderTextColor="#6b7b6f"
                secureTextEntry={!show}
                value={password}
                onChangeText={setPassword}
                style={styles.textInputFlex}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShow(!show)}>
                <Ionicons
                  name={show ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="#6b7b6f"
                  style={{ marginRight: 10 }}
                />
              </TouchableOpacity>
            </View>

             {/* Forgot Password */}
            <TouchableOpacity
            style={styles.forgotContainer}
            onPress={() => navigation.navigate("ForgotPassword")}
            >
            <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Confirm Button */}
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Confirm</Text>
            </TouchableOpacity>

         
            {/* Sign Up */}
            <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
                Don’t have an account?{" "}
                <Text
                style={styles.signupLink}
                onPress={() => navigation.navigate("SignUp")}
                >
                Sign Up
                </Text>
            </Text>
            </View>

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
  header: {
    alignItems: "center",
    paddingTop: 120,
    paddingBottom: 10,
  },
  logo: { width: 110, height: 110, marginBottom: 8 },
  title: {
    fontWeight: "bold",
    color: "#ffffffff",
    fontSize: 18,
    textAlign: "center",
  },
  subtitle: {
    color: "#ffffffff",
    fontSize: 11,
    textAlign: "center",
    marginTop: 40,
  },
  bottomContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 30,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  form: { width: "90%", alignItems: "center" },
  inputRed: {
    backgroundColor: "#f77c83",
    borderRadius: 25,
    width: "100%",
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  inputGreen: {
    backgroundColor: "#d7e2d0",
    borderRadius: 25,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  textInput: { height: 45, color: "#fff" },
  textInputFlex: { flex: 1, height: 45, color: "#333", paddingHorizontal: 10 },
  forgotContainer: {
    width: "100%",
    alignItems: "flex-end",
    paddingRight: 10,
    marginBottom: 20,
  },
  forgotText: { color: "#f77c83", fontWeight: "600" },
  button: {
    backgroundColor: "#f77c83",
    borderRadius: 25,
    width: "70%",
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
  signupText: { color: "#777" },
  signupLink: { color: "#f77c83", fontWeight: "bold" },
  terms: {
    marginTop: 10,
    fontSize: 10,
    color: "#777",
    textAlign: "center",
    width: "80%",
  },
});
