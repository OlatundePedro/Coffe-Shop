import Entypo from "@expo/vector-icons/Entypo";
import { useState } from "react";
import {
    Dimensions,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

const CustomTextInput = ({ label, placeHolder, keyboardType }) => {
  const [visible, setVisible] = useState(false);

  const { width } = Dimensions.get("screen");
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          keyboardType={keyboardType}
          secureTextEntry={label.toLowerCase() === "password" && !visible}
          Style={{ width: width * 0.7 }}
          placeholder={placeHolder}
          placeholderTextColor={"black"}
        />
      </View>

      <View>
        {label.toLowerCase() == "password" ? (
          <Pressable
            onPress={() => {
              setVisible(!visible);
            }}
          >
            {visible ? (
              <Entypo name="eye" size={24} color="blue" />
            ) : (
              <Entypo name="eye-with-line" size={24} color="blue" />
            )}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 25,
    height: 61,
    paddingHorizontal: 16,
    justifyContent: "space-between",
    gap: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    color: "#8F94A3",
    fontSize: 10,
    fontWeight: "semibold",
  },
});

export default CustomTextInput;
