import React from "react";
import { StyleSheet, Text, View } from "react-native";

const privacy = () => {
  return (
    <View style={styles.container}>
      <Text>privacy</Text>
    </View>
  );
};

export default privacy;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
