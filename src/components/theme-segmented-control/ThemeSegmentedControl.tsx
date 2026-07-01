import React, { useRef, useState } from "react";
import { View, Text, Pressable, StyleSheet, Animated } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { MoonDarkIcon, MoonLightIcon, SunDarkIcon, SunLightIcon } from "~/assets/icons";

const ThemeSegmentedControl = ({
    isDark,
    onChange,
}: {
    isDark: boolean;
    onChange: (value: boolean) => void;
}) => {
    const [width, setWidth] = useState(0);
    const translateX = useRef(new Animated.Value(isDark ? 1 : 0)).current;

    const handlePress = (value: boolean) => {
        Animated.timing(translateX, {
            toValue: value ? 1 : 0,
            duration: 200,
            useNativeDriver: true,
        }).start();

        onChange(value);
    };

    const sliderTranslate = translateX.interpolate({
        inputRange: [0, 1],
        outputRange: [0, width / 2 - 4],
    });

    return (
        <View
            style={[styles.container, { backgroundColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)" }]}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
            <Animated.View
                style={[
                    styles.slider,
                    {
                        width: width / 2 - 4,
                        transform: [{ translateX: sliderTranslate }],
                        backgroundColor: isDark ? "rgba(255, 255, 255, 0.1)" : "#fff",
                    },
                ]}
            />

            <Pressable style={styles.option} onPress={() => handlePress(false)}>
                {isDark ? <SunLightIcon /> : <SunDarkIcon />}
                <Text style={[styles.text, { color: isDark ? "#fff" : "#000" }]}> Light</Text>
            </Pressable>

            <Pressable style={styles.option} onPress={() => handlePress(true)}>
                {isDark ? <MoonLightIcon /> : <MoonDarkIcon />}
                <Text style={[styles.text, { color: isDark ? "#fff" : "#000" }]}> Dark</Text>
            </Pressable>
        </View>
    );
};

export default ThemeSegmentedControl;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        width: "100%",
        borderRadius: 20,
        padding: 4,
        // position: "relative",
        bottom: 0,
        position: "absolute",
        alignSelf: "center",
        marginBottom: 20,

    },
    slider: {
        position: "absolute",
        height: "100%",
        borderRadius: 16,
        top: 4,
        left: 4,
    },
    option: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 8,
        zIndex: 2,
    },
    text: {
        fontSize: 14,
    },
});