import { Text, TextProps, StyleSheet } from "react-native";
import { useThemeColors } from "../hooks/useThemeColors";
import { Colors } from "../constants/colors";
type Props = TextProps & {
    variant ? : keyof typeof styles,
    color ? : keyof typeof Colors["light"]
}
export function ThemeText({variant, color, ...rest}: Props) {
    const Colors = useThemeColors();
    return (
        <Text style={[styles[variant ?? "body"], {color: Colors[color ?? "light"]}]} {...rest}/>
    )
}

const styles = StyleSheet.create({
    body:{
        fontSize : 10,
        lineHeight : 16,
        fontFamily : "Poppins_400Regular",
    },

    h1:{
        fontSize : 24,
        lineHeight : 32,
        fontFamily : "Poppins_600SemiBold",
        fontWeight : "600",
    },
    h2:{
        fontSize : 20,
        lineHeight : 28,
        fontFamily : "Poppins_600SemiBold",
    },
})