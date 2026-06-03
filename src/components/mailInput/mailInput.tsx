import { TextInput } from "react-native";
import styles from "./mailInput.styles";

interface MailInputProps {
  value: string;
  onChangeText: (text: string) => void; 
}
{/*La IA nos dijo para que sirve onChangeText, el resto del componente lo hicimos nosotros*/}

export default function mailInput({
  value, onChangeText, }: MailInputProps) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Correo electrónico"
      keyboardType="email-address"
      value={value}
      onChangeText={onChangeText}
    />
  );
}