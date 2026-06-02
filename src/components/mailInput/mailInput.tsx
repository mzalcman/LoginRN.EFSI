import { TextInput } from "react-native";
import styles from "./mailInput.styles";

interface MailInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function mailInput({
  value,
  onChangeText,
}: MailInputProps) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Correo electrónico"
      keyboardType="email-address"
      autoCapitalize="none"
      value={value}
      onChangeText={onChangeText}
    />
  );
}