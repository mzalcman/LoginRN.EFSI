import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },

  successContainer: {
    backgroundColor: "#D4EDDA",
    borderWidth: 1,
    borderColor: "#28A745",
  },

  errorContainer: {
    backgroundColor: "#F8D7DA",
    borderWidth: 1,
    borderColor: "#DC3545",
  },

  successText: {
    color: "#155724",
    fontSize: 14,
    fontWeight: "600",
  },

  errorText: {
    color: "#721C24",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default styles;