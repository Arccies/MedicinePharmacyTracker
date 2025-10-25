import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function SignUpScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSignUp = () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert(`Welcome, ${fullName}!`);
  };

  return (
            

    <SafeAreaView style={styles.safeArea}>
        <View style={styles.backConatiner}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* 🌸 HEADER WITH LIGHT PINK BACKGROUND */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Let’s</Text>
          <Text style={[styles.headerText, styles.boldText]}>Create</Text>
          <Text style={[styles.headerText, styles.boldText]}>Your</Text>
          <Text style={[styles.headerText, styles.boldText]}>Account</Text>
        </View>

        {/* 🌈 GRADIENT BACKGROUND FOR TEXT BOXES */}
        <LinearGradient
          colors={["#f5a7abff", "#f5a7abff", ]}
  locations={[0, 0.15, 1]} // white covers only ~5%
  start={{ x: 0.5, y: 0 }}
  end={{ x: 0.5, y: 1 }}
          style={styles.gradientContainer}
        >
          <View style={styles.formArea}>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#999"
              value={fullName}
              onChangeText={setFullName}
            />

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <View style={styles.passwordWrapper}>
              <TextInput
                style={[styles.input, { flex: 1, marginBottom: 0 }]}
                placeholder="Password"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={22}
                  color="#555"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.passwordWrapper}>
              <TextInput
                style={[styles.input, { flex: 1, marginBottom: 0 }]}
                placeholder="Confirm Password"
                placeholderTextColor="#999"
                secureTextEntry={!showConfirm}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirm(!showConfirm)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showConfirm ? "eye-off" : "eye"}
                  size={22}
                  color="#555"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>
                Already have an account?{" "}
                <Text
                  style={styles.loginLink}
                  onPress={() => navigation.navigate("Login")}
                >
                  Login
                </Text>
              </Text>
            </View>
          </View>
        </LinearGradient>
        
      </ScrollView>
      </View>
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  scroll: { flexGrow: 1 },

 
  headerContainer: {
    paddingTop: 30,
    paddingLeft: 30,
    paddingBottom: 20,
    backgroundColor: "#e97076ff", 
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerText: {
    fontSize: 34,
    color: "#f7e5e6ff",
    fontWeight: "400",
    lineHeight: 42,
  },
  boldText: {
    fontWeight: "bold",
  },


  gradientContainer: {
    flex: 1,
   
    overflow: "hidden",
    paddingVertical: 40,
    paddingHorizontal: 25,
  },


  formArea: {
    width: "100%",
    paddingBottom:"100%"
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 25,
    width: "100%",
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    color: "#333",
  },
  passwordWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    width: "100%",
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  eyeIcon: { paddingHorizontal: 8 },
  signUpButton: {
    backgroundColor: "#f77c83",
    borderRadius: 25,
    width: "70%",
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
    alignSelf: "center",
  },
  signUpText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  loginContainer: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
  },
  loginText: { color: "#fff" },
  loginLink: { color: "#fff", fontWeight: "bold" },

  backConatiner:{
    backgroundColor :"#f5a7abff"
  }
});
