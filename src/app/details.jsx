import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function DetailsScreen() {
  const {
    university,
    country,
    details,
    ranking,
    tuition,
    intake,
    duration,
    popularCourses,
  } = useLocalSearchParams();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.title}>{university}</Text>

        <Text style={styles.country}>{country}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.info}>
            ⭐ Ranking: {ranking}
          </Text>

          <Text style={styles.info}>
            💰 Tuition: {tuition}
          </Text>

          <Text style={styles.info}>
            📅 Intake: {intake}
          </Text>

          <Text style={styles.info}>
            ⏳ Duration: {duration}
          </Text>

          <Text style={styles.info}>
            📚 Popular Courses:
          </Text>

          <Text style={styles.courseText}>
            {popularCourses}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          University Overview
        </Text>

        <Text style={styles.details}>
          {details}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    padding: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    elevation: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 10,
  },

  country: {
    fontSize: 18,
    color: "#2563EB",
    fontWeight: "600",
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: "#EFF6FF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  info: {
    fontSize: 16,
    marginBottom: 8,
    color: "#111827",
  },

  courseText: {
    fontSize: 15,
    color: "#374151",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1E3A8A",
  },

  details: {
    fontSize: 16,
    color: "#4B5563",
    lineHeight: 26,
  },
});