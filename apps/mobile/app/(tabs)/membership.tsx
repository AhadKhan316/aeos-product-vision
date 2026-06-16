import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function MembershipScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Membership wallet</Text>
      <View style={styles.memberCard}>
        <Text style={styles.memberLabel}>AEOS Arts Council</Text>
        <Text style={styles.memberType}>Premium family membership</Text>
        <Text style={styles.memberMeta}>Renewal due in 38 days</Text>
      </View>
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>What this tab will own</Text>
        <Text style={styles.infoCopy}>
          Card wallet, QR verification, renewal reminders, benefit lookup and shared
          family identity.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 18,
    backgroundColor: "#f7f1e8",
    flexGrow: 1,
  },
  title: {
    color: "#133f45",
    fontSize: 32,
    fontWeight: "700",
    marginTop: 18,
  },
  memberCard: {
    padding: 24,
    borderRadius: 24,
    backgroundColor: "#136f73",
    gap: 8,
  },
  memberLabel: {
    color: "#cbe9e7",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  memberType: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
  },
  memberMeta: {
    color: "#d6f4f3",
    fontSize: 15,
  },
  infoCard: {
    padding: 20,
    borderRadius: 22,
    backgroundColor: "white",
    gap: 10,
  },
  infoTitle: {
    color: "#133f45",
    fontSize: 20,
    fontWeight: "700",
  },
  infoCopy: {
    color: "#5c6f72",
    lineHeight: 26,
  },
});

