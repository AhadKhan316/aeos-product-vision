import { ScrollView, StyleSheet, Text, View } from "react-native";

const ticketStates = [
  "Mushaira VIP ticket",
  "Workshop family pass",
  "Conference QR check-in",
];

export default function TicketsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tickets and attendance</Text>
      <Text style={styles.copy}>
        Mobile flows are ready for QR passes, on-site scanning and offline sync.
      </Text>
      {ticketStates.map((ticket) => (
        <View key={ticket} style={styles.ticketCard}>
          <Text style={styles.ticketTitle}>{ticket}</Text>
          <Text style={styles.ticketMeta}>Synced from event operations workspace</Text>
        </View>
      ))}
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
  title: {
    color: "#133f45",
    fontSize: 32,
    fontWeight: "700",
    marginTop: 18,
  },
  copy: {
    color: "#5c6f72",
    fontSize: 16,
    lineHeight: 28,
  },
  ticketCard: {
    padding: 20,
    borderRadius: 22,
    backgroundColor: "white",
    gap: 8,
  },
  ticketTitle: {
    color: "#133f45",
    fontSize: 18,
    fontWeight: "700",
  },
  ticketMeta: {
    color: "#5c6f72",
  },
});

