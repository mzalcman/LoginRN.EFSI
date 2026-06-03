import { Pressable, Text } from "react-native";
import styles from "./boton.styles";

interface BotonProps {
  onPress: () => void;
}

export default function boton({ onPress }: BotonProps) {
  return (
    <Pressable
      style={styles.button}
      onPress={onPress}>
        
      <Text style={styles.text}>
        INGRESAR
      </Text>
    </Pressable>
  );
}