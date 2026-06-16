import { ScrollView, StyleSheet, Text, View } from "react-native";

const prompts = [
  "Mushaira registration",
  "Show my membership card",
  "Send me the certificate link",
];

export default function AssistantScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>AI assistant</Text>
      <Text style={styles.copy}>
        This shell is reserved for WhatsApp-style assistant actions, multilingual help
        and future voice AI expansion.
      </Text>

      <View style={styles.chatCard}>
        {prompts.map((prompt) => (
          <View key={prompt} style={styles.bubble}>
            <Text style={styles.bubbleText}>{prompt}</Text>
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
  chatCard: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: "white",
    gap: 12,
  },
  bubble: {
    padding: 14,
    borderRadius: 18,
    backgroundColor: "#eef6f6",
  },
  bubbleText: {
    color: "#133f45",
    fontWeight: "600",
  },
});

