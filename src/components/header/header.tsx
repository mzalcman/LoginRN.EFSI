import { View, Text } from "react-native";
import styles from "./header.styles";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Login App (Zalcman, Jamilis)
      </Text>
    </View>
  );
}