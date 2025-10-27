import { Image, Text, View } from "react-native";
import Logo from "../assets/images/icon.png";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image source={Logo} style={{width: 100, height: 100}} />
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
