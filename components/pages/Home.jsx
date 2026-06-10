import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Card from "../_ui/Card";
import Input from "../atoms/Input";
import { products } from "../constants/data";
import { colors } from "../theme";

export default function Home() {
  const categories = [
    "semua",
    ...new Set(products.map((item) => item.category)).values(),
  ];

  const [categoryClicked, setCategoryClicked] = useState(
    Object.fromEntries(
      categories.map((category, index) => [category, index === 0]),
    ),
  );

  const handleCategoryPress = (category) => {
    setCategoryClicked(
      Object.fromEntries(categories.map((cat) => [cat, cat === category])),
    );
  };

  const [items, setItems] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerText}>Apa yang ingin Anda</Text>
          <Text style={[styles.headerText, { color: colors.primary }]}>
            Nikmati hari ini?
          </Text>
        </View>
        <View>
          <Input
            placeholder={"Cari menu imajinatif"}
            style={{
              height: 50,
              backgroundColor: "white",
            }}
            leftIcon={<Ionicons name="search-outline" size={24} />}
          />
        </View>
      </View>

      <ScrollView horizontal={true} style={styles.categoryContainer}>
        {categories.map((category, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.category,
              {
                backgroundColor: categoryClicked[category]
                  ? colors.primary
                  : colors.buttonSecondary,
              },
            ]}
            onPress={() => handleCategoryPress(category)}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color: categoryClicked[category] ? "white" : "black",
                },
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {items && (
        <TouchableOpacity style={styles.cartIcon}>
          <Ionicons name="cart-outline" size={24} color={"white"} />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{items}</Text>
          </View>
        </TouchableOpacity>
      )}
      <ScrollView
        style={styles.productsContainer}
        contentContainerStyle={{
          paddingBottom: 250,
        }}
      >
        {products.map(({ name, img, price, isFavorite, isTrending }, index) => (
          <Card
            key={index}
            style={{
              padding: 5,
              paddingVertical: 20,
              marginBottom: 20,
              borderRadius: 24,
            }}
          >
            <View style={styles.products}>
              {img ? (
                <Image style={styles.productImage} source={img} />
              ) : (
                <Ionicons name="pizza-outline" size={240} />
              )}

              <View style={styles.productFooter}>
                <View style={styles.productFooterLeft}>
                  <View style={{ flexDirection: "row", gap: 15 }}>
                    {isFavorite && (
                      <Text
                        style={[
                          {
                            backgroundColor: colors.secondary,
                            color: "black",
                            padding: 5,
                            borderRadius: 10,
                            fontWeight: "bold",
                          },
                        ]}
                      >
                        Favorite
                      </Text>
                    )}
                    {isTrending && (
                      <Text
                        style={[
                          {
                            backgroundColor: colors.tertiary,
                            color: "black",
                            padding: 5,
                            borderRadius: 10,
                            fontWeight: "bold",
                          },
                        ]}
                      >
                        Trending
                      </Text>
                    )}
                  </View>
                  <Text style={styles.productFont}>{name}</Text>
                  <Text style={[styles.productFont, { color: colors.primary }]}>
                    Rp. {price}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => setItems(items + 1)}
                >
                  <Ionicons name="add-outline" size={24} />
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    margin: 0,
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  headerText: {
    fontSize: 30,
    fontWeight: "bold",
  },
  container: {
    gap: 10,
  },
  categoryContainer: {
    flexDirection: "row",
    height: 50,
  },
  category: {
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginHorizontal: 7,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryText: {
    textTransform: "capitalize",
  },
  productsContainer: {
    padding: 15,
  },
  productImage: {
    height: 250,
    width: "100%",
    resizeMode: "contain",
  },
  products: {
    width: "100%",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  productFooter: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productFooterLeft: {
    gap: 10,
  },
  productFont: {
    fontSize: 16,
  },
  addButton: {
    backgroundColor: colors.addButton,
    borderRadius: 26,
    padding: 10,
  },
  cartIcon: {
    backgroundColor: colors.primary,
    position: "absolute",
    right: 20,
    top: 550,
    zIndex: 999,
    padding: 14,
    borderRadius: 26,
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 20,
    height: 20,
    borderRadius: 12,
    backgroundColor: "#FFD54F",
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    fontSize: 12,
    fontWeight: "bold",
  },
});
