import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../theme";

export default function Input({
  placeholder,
  label,
  style,
  onChangeText,
  secureTextEntry,
  value,
  leftIcon,
  rightIcon,
  rightIconOnClick,
}) {
  return (
    <View style={styles.container}>
      {label && <Text>{label}</Text>}
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { paddingLeft: leftIcon && 45 }, style]}
          placeholder={placeholder}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          value={value}
        />
        {leftIcon &&
          React.cloneElement(leftIcon, {
            style: [styles.leftIcon, leftIcon.props.style],
          })}
        {rightIcon && (
          <TouchableOpacity onPress={rightIconOnClick} style={styles.rightIcon}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  input: {
    padding: 12,
    backgroundColor: colors.background,
    borderRadius: 16,
  },
  inputContainer: {
    justifyContent: "center",
    position: "relative",
  },
  leftIcon: {
    position: "absolute",
    left: 12,
  },
  rightIcon: {
    position: "absolute",
    right: 12,
  },
});
