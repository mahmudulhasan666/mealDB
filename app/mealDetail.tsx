import { Text, ScrollView, Image, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";

export default function MealDetailScreen(){
  const { id } = useLocalSearchParams<{id:string}>();
  const [meal,setMeal]=useState<any>(null);

  useEffect(()=>{
    if(!id)return;

    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res=>res.json())
      .then(data=>setMeal(data.meals[0]));
  },[id]);

  if(!meal){
    return <Text style={{padding:20}}>Loading...</Text>;
  }

  return(
    <ScrollView>
      <Image source={{uri:meal.strMealThumb}} style={styles.image}/>

      <Text style={styles.title}>{meal.strMeal}</Text>

      <Text style={styles.heading}>Instructions</Text>
      <Text style={styles.text}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles=StyleSheet.create({
  image:{
    width:"100%",
    height:250
  },
  title:{
    fontSize:24,
    fontWeight:"bold",
    padding:12
  },
  heading:{
    fontSize:18,
    fontWeight:"bold",
    paddingHorizontal:12,
    marginTop:10
  },
  text:{
    padding:12,
    lineHeight:22
  }
});
