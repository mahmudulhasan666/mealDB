import { View, Text, FlatList, Pressable, Image, StyleSheet } from "react-native";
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
    <FlatList
      data={categories}
      keyExtractor={item=>item.idCategory}
      contentContainerStyle={{padding:12}}
      renderItem={({item})=>(
        <Pressable
          style={styles.card}
          onPress={()=>router.push({
            pathname:"/meals",
            params:{category:item.strCategory}
          })}
        >
          <Image
            source={{uri:item.strCategoryThumb}}
            style={styles.image}
          />
          <View style={styles.overlay}>
            <Text style={styles.text}>{item.strCategory}</Text>
          </View>
        </Pressable>
      )}
    />
  );
}

const styles=StyleSheet.create({
  card:{
    marginBottom:16,
    borderRadius:14,
    overflow:"hidden"
  },
  image:{
    height:180,
    width:"100%"
  },
  overlay:{
    position:"absolute",
    bottom:0,
    width:"100%",
    padding:10,
    backgroundColor:"rgba(0,0,0,0.5)"
  },
  text:{
    color:"#fff",
    fontSize:20,
    fontWeight:"bold"
  }
});
