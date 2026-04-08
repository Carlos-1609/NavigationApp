import { Redirect } from "expo-router";
import React from "react";

const App = () => {
  return (
    // <Redirect href="/(stack)/home"></Redirect>
    // <Redirect href={"/tabs/(stack)/home"}></Redirect>
    <Redirect href={"/home"}></Redirect>

    // <SafeAreaView>
    //   <View className="mt-5 mx-6">
    //     <Text className="text-2xl font-work-black text-primary">Hello</Text>
    //   </View>
    //   <Link
    //     className="text-2xl font-work-black text-secondary"
    //     href="/products"
    //   >
    //     Hello
    //   </Link>
    // </SafeAreaView>
  );
};

export default App;
