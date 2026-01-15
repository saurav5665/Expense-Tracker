import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import React, { useLayoutEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, Alert, StyleSheet, ScrollView } from 'react-native';

const Expenses = () => {
  const [ExpenseData, setExpenseData] = useState([]);
  const url = "http://192.168.29.237:3000/Expense";

  const getExpenseData = async () => {
    const resp = await axios.get(url);
    setExpenseData(resp.data);
  };

  const handleDelete = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this expense?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "OK",
          onPress: async () => {
            await axios.delete(`${url}/${id}`);
            getExpenseData();
          },
          style: "destructive"
        }
      ]
    );
  };

  useLayoutEffect(() => {
    getExpenseData();
  }, []);

  const CardItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>₹{item.amount}</Text>
      <Text style={styles.cardText}>Category: {item.category}</Text>
      <Text style={styles.cardText}>Date: {item.date}</Text>
      <Text style={styles.cardText}>Description: {item.despt}</Text>
      <View style={styles.cardFooter}>
        <Pressable style={styles.btnEdit}>
        <Text style={styles.btnText}>Edit</Text>
        </Pressable>
        <Pressable style={styles.btnDelete} onPress={() => handleDelete(item.id)}>
          <Text style={styles.btnText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Expense List</Text>
      <FlatList
        data={ExpenseData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={CardItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Expenses;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9eef6',
    paddingHorizontal: 10,
    paddingTop: 30,
    marginTop:30
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2b2a2a',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    marginHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    marginBottom: 6,
    color: '#333',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  btnEdit: {
    backgroundColor: '#00796b',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  btnDelete: {
    backgroundColor: '#d32f2f',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
