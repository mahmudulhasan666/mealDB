import { View, Text, FlatList, Pressable, Image, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { useLocalSearchParams, router } from "expo-router";

export default function MealsScreen(){
  const { category } = useLocalSearchParams<{category:string}>();
  const [meals,setMeals]=useState<any[]>([]);

  useEffect(()=>{
    if(!category)return;

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then(res=>res.json())
      .then(data=>setMeals(data.meals));
  },[category]);

  return(
    <FlatList
      data={meals}
      keyExtractor={item=>item.idMeal}
      contentContainerStyle={{padding:12}}
      renderItem={({item})=>(
        <Pressable
          style={styles.card}
          onPress={()=>router.push({
            pathname:"/mealDetail",
            params:{id:item.idMeal}
          })}
        >
          <Image source={{uri:item.strMealThumb}} style={styles.image}/>
          <Text style={styles.name}>{item.strMeal}</Text>
        </Pressable>
      )}
    />
  );
}

const styles=StyleSheet.create({
  card:{
    marginBottom:16,
    backgroundColor:"#fff",
    borderRadius:12,
    overflow:"hidden",
    elevation:3
  },
  image:{
    height:160,
    width:"100%"
  },
  name:{
    padding:10,
    fontSize:16,
    fontWeight:"600"
  }
});
