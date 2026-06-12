import { Pressable, Text, StyleProp, TextStyle } from "react-native"
import { styles } from "../CSS/styles";
import { ViewStyle } from "react-native";

type Btn = {
    text: string;
    active: boolean;
    onPress: () => void;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
}
export function ButtonMenu({ text, active, onPress, style, textStyle }: Btn) {
    return (
        <Pressable onPress={onPress} style={[styles.btnMenu, active && styles.btnMenuActive, style]}>
            <Text style={[styles.btnMenuText, active && styles.btnMenuTextActive, textStyle]}>{text}</Text>
        </Pressable>);
}