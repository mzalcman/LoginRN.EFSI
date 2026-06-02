import { TextInput } from "react-native";
import styles from "./contraseñaInput.styles";

interface ContraseñaInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function contraseñaInput({
  value,
  onChangeText,
}: ContraseñaInputProps) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Contraseña"
      secureTextEntry={true}
      value={value}
      onChangeText={onChangeText}
    />
  );
}