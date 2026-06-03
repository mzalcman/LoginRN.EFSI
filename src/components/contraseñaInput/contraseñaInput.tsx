import { TextInput } from "react-native";
import styles from "./contraseñaInput.styles";

interface ContraseñaInputProps {
  value: string;
  onChangeText: (text: string) => void;
}
{/*La IA nos dijo para que sirve onChangeText, el resto del componente lo hicimos nosotros*/}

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