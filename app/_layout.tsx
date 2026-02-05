import { Stack } from "expo-router";

export default function RootLayout(){
  return(
    <Stack>
      <Stack.Screen name="(tabs)" options={{headerShown:false}} />
      <Stack.Screen name="meals" options={{title:"Meals"}} />
      <Stack.Screen name="mealDetail" options={{title:"Details"}} />
    </Stack>
  );
}
