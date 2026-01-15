import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'

const Dashboard = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Daily Expense </Text>      
        <View style={styles.card}>
          <View style={styles.cardBody}>
            <Text style={styles.label}>Total Expense</Text>
            <Text style={styles.label}>Duration</Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.amount}>₹1200/-</Text>
            <Text style={styles.date}>25-04-25 - 26-04-25</Text>
          </View>
        </View>


        <Text style={styles.header}>Weekly Expense </Text>      
        <View style={styles.card}>
          <View style={styles.cardBody}>
            <Text style={styles.label}>Total Expense</Text>
            <Text style={styles.label}>Duration</Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.amount}>₹1200/-</Text>
            <Text style={styles.date}>25-04-25 - 26-04-25</Text>
          </View>
        </View>


        <Text style={styles.header}>Monthly Expense </Text>      
        <View style={styles.card}>
          <View style={styles.cardBody}>
            <Text style={styles.label}>Total Expense</Text>
            <Text style={styles.label}>Duration</Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.amount}>₹1200/-</Text>
            <Text style={styles.date}>25-04-25 - 26-04-25</Text>
          </View>
        </View>
    </ScrollView>
  )
}

export default Dashboard

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#f0f4f8',
    marginTop:50
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1a1a1a',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amount: {
    backgroundColor: '#00796b',
    color: 'white',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    fontSize: 20,
    fontWeight: 'bold',
  },
  date: {
    backgroundColor: '#c62828',
    color: 'white',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    fontSize: 16,
    fontWeight: '500',
  },
})
