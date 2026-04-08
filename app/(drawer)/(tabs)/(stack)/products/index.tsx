import { products } from "@/store/products.store";
import { Link } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";

const ProductsScreen = () => {
  return (
    <View className="flex-1 px-4">
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="mt-10 ">
            <Text className="text-2xl font-work-black">{item.title}</Text>
            <Text className="">{item.description}</Text>
            <View className="flex-row justify-between mt-2">
              <Text className="font-work-black">{item.price}</Text>
              <Link className="text-primary" href={`/products/${item.id}`}>
                Ver Detalles
              </Link>
            </View>
          </View>
        )}
      ></FlatList>
    </View>
  );
};

export default ProductsScreen;
