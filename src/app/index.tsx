import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";

const programs = [
  {
    id: "1",
    university: "University of Toronto",
    country: "🇨🇦 Canada",
    description:
      "Top ranked university offering multiple international programs.",
    details:
      "The University of Toronto is one of Canada's leading institutions with over 97,000 students. It offers globally recognized programs in Computer Science, Engineering, Business, Medicine, and Artificial Intelligence.",
    ranking: "#21 QS World Ranking",
    tuition: "$45,000 - $60,000 per year",
    intake: "September, January",
    duration: "4 Years",
    popularCourses:
      "Computer Science, Data Science, MBA, Engineering",
  },
  {
    id: "2",
    university: "University of Melbourne",
    country: "🇦🇺 Australia",
    description:
      "Popular destination for international students.",
    details:
      "The University of Melbourne is Australia's top-ranked university known for excellence in research, healthcare, business, and technology.",
    ranking: "#14 QS World Ranking",
    tuition: "$35,000 - $55,000 per year",
    intake: "February, July",
    duration: "3 - 4 Years",
    popularCourses:
      "Business Analytics, Engineering, Medicine, IT",
  },
  {
    id: "3",
    university: "University of Oxford",
    country: "🇬🇧 United Kingdom",
    description:
      "One of the oldest and most prestigious universities.",
    details:
      "Founded in 1096, Oxford is renowned for academic excellence, world-class faculty, extensive libraries, and a global alumni network.",
    ranking: "#3 QS World Ranking",
    tuition: "$40,000 - $65,000 per year",
    intake: "October",
    duration: "3 - 4 Years",
    popularCourses:
      "Law, Computer Science, Economics, Medicine",
  },
  {
    id: "4",
    university: "Massachusetts Institute of Technology",
    country: "🇺🇸 United States",
    description:
      "World leader in technology and innovation.",
    details:
      "MIT is globally recognized for cutting-edge research and innovation in technology, engineering, robotics, and entrepreneurship.",
    ranking: "#1 QS World Ranking",
    tuition: "$58,000 per year",
    intake: "September",
    duration: "4 Years",
    popularCourses:
      "Computer Science, AI, Robotics, Engineering",
  },
  {
    id: "5",
    university: "National University of Singapore",
    country: "🇸🇬 Singapore",
    description:
      "Asia's leading university with strong global reputation.",
    details:
      "NUS provides world-class education with a strong focus on innovation, sustainability, and research.",
    ranking: "#8 QS World Ranking",
    tuition: "$25,000 - $40,000 per year",
    intake: "August, January",
    duration: "4 Years",
    popularCourses:
      "Computer Science, Business, Data Analytics, Engineering",
  },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>🎓 Study Abroad Programs</Text>
        <Text style={styles.subHeading}>
          Explore Top Universities Worldwide
        </Text>
      </View>

      <FlatList
        data={programs}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "./details",
                params: {
                  university: item.university,
                  country: item.country,
                  details: item.details,
                  ranking: item.ranking,
                  tuition: item.tuition,
                  intake: item.intake,
                  duration: item.duration,
                  popularCourses: item.popularCourses,
                },
              })
            }
          >
            <Text style={styles.title}>{item.university}</Text>

            <Text style={styles.country}>{item.country}</Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

            <Text style={styles.ranking}>
              ⭐ {item.ranking}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    padding: 16,
  },

  header: {
    backgroundColor: "#2563EB",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },

  subHeading: {
    color: "#DBEAFE",
    textAlign: "center",
    marginTop: 5,
    fontSize: 14,
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 5,
  },

  country: {
    fontSize: 15,
    color: "#2563EB",
    fontWeight: "600",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 22,
  },

  ranking: {
    marginTop: 10,
    color: "#F59E0B",
    fontWeight: "bold",
  },
});