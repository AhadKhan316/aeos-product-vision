import { ScrollView, StyleSheet, Text, View } from "react-native";

const organizations = [
  "Arts Council",
  "University",
  "NGO",
  "Film Festival",
];

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>AEOS mobile shell</Text>
      <Text style={styles.title}>One app for every organization you serve.</Text>
      <Text style={styles.copy}>
        Users can switch between councils, schools and nonprofit programs while
        carrying the same tickets, memberships and assistant experiences.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Organization switcher</Text>
        {organizations.map((organization) => (
          <View key={organization} style={styles.item}>
            <Text style={styles.itemText}>{organization}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 16,
    backgroundColor: "#f7f1e8",
    flexGrow: 1,
  },
  eyebrow: {
    color: "#ff6e54",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginTop: 18,
  },
  title: {
    color: "#133f45",
    fontSize: 34,
    fontWeight: "700",
  },
  copy: {
    color: "#5c6f72",
    fontSize: 16,
    lineHeight: 28,
  },
  card: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: "white",
    gap: 12,
  },
  cardTitle: {
    color: "#133f45",
    fontSize: 20,
    fontWeight: "700",
  },
  item: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#f2f6f6",
  },
  itemText: {
    color: "#133f45",
    fontSize: 15,
    fontWeight: "600",
  },
});

