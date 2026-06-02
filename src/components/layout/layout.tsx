import { ReactNode } from "react";
import { View } from "react-native";
import styles from "./layout.styles";

interface LayoutProps {
  children: ReactNode;
}

export default function layout({ children }: LayoutProps) {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
}