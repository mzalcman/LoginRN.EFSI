import { View } from "react-native";
import Header from "./src/components/header/header";
import LoginForm from "./src/components/loginForm/loginForm";

export default function App() {
  return (
    <View style={{ flex: 1}}>
      <Header />
      <LoginForm />
    </View>
  );
}