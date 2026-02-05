import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { router } from "expo-router";

export default function CategoriesScreen(){
  const [categories,setCategories]=useState<any[]>([]);

  useEffect(()=>{
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(res=>res.json())
      .then(data=>setCategories(data.categories));
  },[]);

  return(
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={item=>item.idCategory}
        renderItem={({item})=>(
          <Pressable
            style={styles.card}
            onPress={()=>router.push({
              pathname:"/meals",
              params:{category:item.strCategory}
            })}
          >
            <Text style={styles.text}>{item.strCategory}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles=StyleSheet.create({
  container:{padding:10},
  card:{
    padding:20,
    backgroundColor:"#e76f51",
    borderRadius:10,
    marginVertical:8
  },
  text:{color:"#fff",fontSize:18,fontWeight:"bold"}
});
