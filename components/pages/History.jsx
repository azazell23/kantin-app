import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Card from "../_ui/Card";
import { transactions } from "../constants/data";
import { colors } from "../theme";

export default function History() {
  const categories = ["semua", "berjalan", "selesai"];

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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Pesanan Saya</Text>
        <Text style={{ fontSize: 18 }}>
          Lacak semua petualangan kulinermu di sini.
        </Text>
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
      <ScrollView
        style={styles.transactionContainer}
        contentContainerStyle={{
          paddingBottom: 250,
        }}
      >
        {transactions.map(({ name, invoice_no, total, date, time, status }) => (
          <Card
            style={{ marginBottom: 20, padding: 15, paddingHorizontal: 15 }}
          >
            <View>
              <View
                style={[
                  styles.transactionHeader,
                  {
                    paddingBottom: 14,
                    justifyContent: "space-between",
                    width: "100%",
                  },
                ]}
              >
                <View style={[styles.transactionHeader, { gap: 10 }]}>
                  <View>
                    <Ionicons
                      name="pizza-outline"
                      size={24}
                      style={{
                        backgroundColor: colors.tertiary,
                        padding: 7,
                        borderRadius: 26,
                      }}
                    />
                  </View>
                  <View>
                    <Text style={styles.transactionFont}>{name}</Text>
                    <Text style={styles.transactionFont}>{invoice_no}</Text>
                  </View>
                </View>

                <View>
                  <Text
                    style={{
                      backgroundColor:
                        status == "Diproses"
                          ? "#FFF1B9"
                          : status == "Selesai"
                            ? "#B1FFF7"
                            : "#F3632D",
                      padding: 4,
                      borderRadius: 14,
                    }}
                  >
                    {status}
                  </Text>
                </View>
              </View>
              <View style={styles.transactionFooter}>
                <View>
                  <Text>
                    {date}, {time}
                  </Text>
                  <Text
                    style={[styles.transactionFont, { color: colors.primary }]}
                  >
                    Rp. {total}
                  </Text>
                </View>
                <TouchableOpacity
                  style={{
                    backgroundColor: colors.primary,
                    flexDirection: "row",
                    alignItems: "center",
                    padding: 6,
                    paddingHorizontal: 12,
                    gap: 6,
                    borderRadius: 16,
                  }}
                >
                  <Ionicons name="menu-outline" size={20} color={"white"} />
                  <Text style={{ color: "white" }}>Pesan Lagi</Text>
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
  container: {
    gap: 10,
  },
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
  categoryContainer: {
    flexDirection: "row",
    height: 40,
    paddingLeft: 10,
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
  transactionContainer: {
    paddingHorizontal: 20,
  },
  transactionHeader: {
    flexDirection: "row",
  },
  transactionFont: {
    fontSize: 16,
  },
  transactionFooter: {
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
