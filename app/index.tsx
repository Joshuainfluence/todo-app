import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.content}>Hello  name is influence and this is my App .</Text>
      <Link style={styles.link} href={"/about"}>visit home page</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "blue",
    gap: 10
  },

  link: {
    color: "red",
    fontSize: 30
  },

  content: {
    fontSize: 23,
    color: "white",
  }
})
