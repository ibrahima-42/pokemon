import { View, ViewProps, StyleSheet, ViewStyle } from "react-native";
import { useThemeColors } from "../hooks/useThemeColors";
import { Shadow } from "../constants/Shadow";
type Props =  ViewProps

const colors= useThemeColors();

export function Card({style, ...rest}:Props){
    return (
        <View style= {[style, styles.card]} {...rest}/>
         
    )
}

const styles = StyleSheet.create({
    card:{
        padding : 16,
        borderRadius : 8,
        backgroundColor : colors.light,
        ...Shadow.dp2
    }
})satisfies Record<string, ViewStyle>

     