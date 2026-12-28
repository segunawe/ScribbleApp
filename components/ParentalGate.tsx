import React, { useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  visible: boolean;
  onSuccess: () => void;
  onCancel: () => void;
}

/**
 * A simple parental gate shown before actions that leave the app
 * (e.g. the native Share sheet). Required by Apple's Kids guidelines
 * and Google's Families policy: the challenge must be solvable by an
 * adult but not a young child.
 *
 * The child is asked to tap the answer to a small multiplication
 * problem, chosen from four options.
 */
export default function ParentalGate({ visible, onSuccess, onCancel }: Props) {
  const [a, setA] = useState(6);
  const [b, setB] = useState(7);
  const [choices, setChoices] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);

  // Regenerate the challenge each time the gate opens.
  useEffect(() => {
    if (!visible) return;
    const x = 3 + Math.floor(Math.random() * 7); // 3–9
    const y = 3 + Math.floor(Math.random() * 7); // 3–9
    const answer = x * y;

    // Build three plausible distractors near the real answer.
    const options = new Set<number>([answer]);
    while (options.size < 4) {
      const delta = (1 + Math.floor(Math.random() * 6)) * (Math.random() < 0.5 ? -1 : 1);
      const candidate = answer + delta;
      if (candidate > 0) options.add(candidate);
    }

    // Shuffle.
    const shuffled = Array.from(options).sort(() => Math.random() - 0.5);

    setA(x);
    setB(y);
    setChoices(shuffled);
    setWrong(false);
  }, [visible]);

  const handleChoice = (value: number) => {
    if (value === a * b) {
      onSuccess();
    } else {
      setWrong(true);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>Ask a grown-up 🧑‍🍼</Text>
          <Text style={styles.title}>
            What is {a} × {b}?
          </Text>

          <View style={styles.grid}>
            {choices.map((c) => (
              <TouchableOpacity
                key={c}
                style={styles.choice}
                onPress={() => handleChoice(c)}
                activeOpacity={0.8}
              >
                <Text style={styles.choiceText}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {wrong && <Text style={styles.wrong}>Not quite — try again.</Text>}

          <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 28,
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFB703",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0D2B6E",
    marginBottom: 24,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    gap: 12,
  },
  choice: {
    width: "47%",
    backgroundColor: "#F4F4F4",
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
  },
  choiceText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1a1a1a",
  },
  wrong: {
    marginTop: 16,
    color: "#FF3B30",
    fontSize: 14,
    fontWeight: "600",
  },
  cancelBtn: {
    marginTop: 20,
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#999",
  },
});
