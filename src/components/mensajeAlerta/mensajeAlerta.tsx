import { View, Text } from "react-native";
import styles from "./mensajeAlerta.styles";

interface MensajeAlertaProps {
  mensaje: string;
  esError: boolean;
}

{/*Hecho con IA*/}
export default function mensajeAlerta({
  mensaje,
  esError,
}: MensajeAlertaProps) {
  if (!mensaje) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        esError
          ? styles.errorContainer
          : styles.successContainer,
      ]}
    >
      <Text
        style={
          esError
            ? styles.errorText
            : styles.successText
        }
      >
        {mensaje}
      </Text>
    </View>
  );
}