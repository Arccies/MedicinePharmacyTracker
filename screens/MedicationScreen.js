import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  StyleSheet,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useNavigation } from "@react-navigation/native";

export default function MedicationScreen() {
  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false);
  const [medications, setMedications] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [name, setName] = useState("");
  const [takenFor, setTakenFor] = useState("");
  const [dose, setDose] = useState("");
  const [frequency, setFrequency] = useState("1x");
  const [timesTaken, setTimesTaken] = useState("8:00 AM");
  const [dateStop, setDateStop] = useState(
    new Date().toLocaleDateString("en-US")
  );

  // calendar state
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);

  const handleConfirmDate = (date) => {
    const formattedDate = date.toLocaleDateString("en-US");
    setDateStop(formattedDate);
    hideDatePicker();
  };

  const resetForm = () => {
    setName("");
    setTakenFor("");
    setDose("");
    setFrequency("1x");
    setTimesTaken("8:00 AM");
    setDateStop(new Date().toLocaleDateString("en-US"));
    setIsEditing(false);
    setSelectedId(null);
  };

  const handleSave = () => {
    if (!name || !takenFor || !dose || !dateStop) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (isEditing) {
      setMedications((prev) =>
        prev.map((item) =>
          item.id === selectedId
            ? { ...item, name, takenFor, dose, frequency, timesTaken, dateStop }
            : item
        )
      );
    } else {
      const newMed = {
        id: Date.now().toString(),
        name,
        takenFor,
        dose,
        frequency,
        timesTaken,
        dateStop,
      };
      setMedications([...medications, newMed]);
    }

    setModalVisible(false);
    resetForm();
  };

  const handleDelete = (id) => {
    Alert.alert("Delete", "Are you sure you want to delete this medication?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setMedications((prev) => prev.filter((x) => x.id !== id));
        },
      },
    ]);
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setSelectedId(item.id);
    setName(item.name);
    setTakenFor(item.takenFor);
    setDose(item.dose);
    setFrequency(item.frequency);
    setTimesTaken(item.timesTaken);
    setDateStop(item.dateStop);
    setModalVisible(true);
  };

  const handleFrequencyChange = (value) => {
    setFrequency(value);
    const presets = {
      "1x": "8:00 AM",
      "2x": "8:00 AM, 8:00 PM",
      "3x": "8:00 AM, 1:00 PM, 8:00 PM",
      "4x": "8:00 AM, 12:00 PM, 4:00 PM, 8:00 PM",
      "5x": "7:00 AM, 11:00 AM, 3:00 PM, 7:00 PM, 10:00 PM",
    };
    setTimesTaken(presets[value]);
  };

  return (
    <LinearGradient colors={["#f9b3b3", "#e36b6b"]} style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Ionicons name="arrow-back" size={28} color="#ff4d6d" />
      </TouchableOpacity>

      <Text style={styles.header}>Medication List</Text>

      {medications.length === 0 ? (
        <Text style={styles.emptyText}>No medications added yet.</Text>
      ) : (
        <FlatList
          data={medications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text>Taken For: {item.takenFor}</Text>
                <Text>Dose: {item.dose}</Text>
                <Text>Frequency: {item.frequency}</Text>
                <Text>Times Taken: {item.timesTaken}</Text>
                <Text>Date Stop: {item.dateStop}</Text>
              </View>
              <View style={styles.cardButtons}>
                <TouchableOpacity onPress={() => handleEdit(item)}>
                  <Ionicons name="create-outline" size={22} color="#007bff" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item.id)}>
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
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={modalVisible} animationType="fade" transparent>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={["#ffffff", "#ffffffff"]}
            locations={[0, 0.15]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.modalContent}
          >
            <Text style={styles.modalTitle}>
              {isEditing ? "Edit Medication" : "Add New Medication"}
            </Text>

            <ScrollView>
              <TextInput
                placeholder="Medication Name"
                style={styles.input}
                value={name}
                onChangeText={setName}
              />
              <TextInput
                placeholder="Taken For"
                style={styles.input}
                value={takenFor}
                onChangeText={setTakenFor}
              />
              <TextInput
                placeholder="Dose"
                style={styles.input}
                value={dose}
                onChangeText={setDose}
              />

              <Text style={styles.label}>Frequency:</Text>
              <Picker
                selectedValue={frequency}
                style={styles.picker}
                onValueChange={handleFrequencyChange}
              >
                <Picker.Item label="1x" value="1x" />
                <Picker.Item label="2x" value="2x" />
                <Picker.Item label="3x" value="3x" />
                <Picker.Item label="4x" value="4x" />
                <Picker.Item label="5x" value="5x" />
              </Picker>

              <TextInput
                placeholder="Times Taken"
                style={styles.input}
                value={timesTaken}
                editable={false}
              />

              {/* 📅 Date Stop Button */}
              <TouchableOpacity
                style={[styles.input, styles.dateButton]}
                onPress={showDatePicker}
              >
                <Ionicons name="calendar-outline" size={20} color="#f77c83" />
                <Text style={styles.dateText}>{dateStop}</Text>
              </TouchableOpacity>

              <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                onConfirm={handleConfirmDate}
                onCancel={hideDatePicker}
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: "#f77c83" }]}
                  onPress={handleSave}
                >
                  <Text style={styles.modalButtonText}>
                    {isEditing ? "Update" : "Save"}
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
    color: "#ff4d6d",
    marginTop: 50,
    marginBottom: 20,
  },
  emptyText: { textAlign: "center", color: "#555" },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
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
  picker: { backgroundColor: "#fff", borderRadius: 10, marginBottom: 10 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  modalButton: {
    flex: 1,
    margin: 5,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 10,
  },
  dateText: {
    fontSize: 16,
    color: "#333",
  },
});
