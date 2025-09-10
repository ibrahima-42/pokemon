import { Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import { ThemeText } from "./component/themeText";
import { useThemeColors } from "./hooks/useThemeColors";
import { Card } from "./component/Card";
import { FlatList } from "react-native";

export default function Index() {

const colors= useThemeColors();
const pokemons = Array.from({length: 36}, (_, i) => ({
    name: 'pokemon name',
    id: i + 1,
}))

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background}]} >
      
      <View style= {styles.header}>
        <Image source={require("../assets/images/Pokeball.svg")} width={24} height={24}/>
        <ThemeText variant="h1" color="light">Pokemon</ThemeText>
      </View>
      <Card style={styles.body}>
        <FlatList
        data={pokemons}
        numColumns={3}
        contentContainerStyle={styles.gridGap}
        columnWrapperStyle={styles.gridGap}
        renderItem={({item}) => <Card style={{flex: 1/3}}>
          <Text>{item.name}</Text>
        </Card>}
        />
      </Card>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding : 4
  },

  header:{
    flexDirection : "row",
    alignItems : "center",
    gap : 16,
    padding : 16,
  },

  body:{
    flex : 1,
    padding : 16,
  },
  gridGap : {
    gap : 10,
  }
})