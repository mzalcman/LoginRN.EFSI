import { View, Text, Image } from "react-native";
import styles from "./loginForm.styles";
import MailInput from "../mailInput/mailInput";
import ContraseñaInput from "../contraseñaInput/contraseñaInput";
import Boton from "../boton/boton";
import MensajeAlerta from "../mensajeAlerta/mensajeAlerta";
import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);

  const usuarioValido = "simon@galaxies.dev";
  const contraseñaValida = "1234567";

  const validarLogin = () => {
    if (
      email === usuarioValido &&
      password === contraseñaValida
    ) {
      setMensaje("Login exitoso");
      setEsError(false);
    } else {
      setMensaje(
        "Usuario o contraseña incorrectos. Vuelva a intentar."
      );
      setEsError(true);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("../../../assets/CocaCola_.png")} style={styles.image} /> 

      <MailInput
        value={email}
        onChangeText={setEmail}/>

      <ContraseñaInput
        value={password}
        onChangeText={setPassword}/>

      <Boton onPress={validarLogin} />

      <MensajeAlerta
        mensaje={mensaje}
        esError={esError}/>

      <Text style={styles.link}>
        ¿Olvidaste la clave?
      </Text>
      
      <Text style={styles.link}>
        Crear cuenta
      </Text>
    </View>
  );
}