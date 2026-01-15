import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Homescreen = () => {
    const navigation = useNavigation();
    const [ExpenseData, setExpenseData] = useState({
        amount: '',
        category: '',
        despt: '',
        date: new Date().toLocaleDateString()
    });

    const [recentExpenses, setRecentExpenses] = useState([]);

    const fetchRecentExpenses = async () => {
        let res = await axios.get("http://192.168.29.237:3000/Expense");
        const data = res.data;
        const lastFive = data.slice(-5).reverse();
        setRecentExpenses(lastFive);
    };

    const handleTextChange = (key, value) => {
        setExpenseData((prev) => ({ ...prev, [key]: value }));
    };

    const handleAddExpense = async () => {
        const dataToSend = {
            ...ExpenseData,
            date: new Date().toLocaleDateString()
        };
        await axios.post("http://192.168.29.237:3000/Expense", dataToSend);

        Alert.alert("Success", "Expense added successfully");

        setExpenseData({
            amount: '',
            category: '',
            despt: '',
            date: new Date().toLocaleDateString()
        });

        fetchRecentExpenses();
        navigation.navigate("Expenses");
    };

    useEffect(() => {
        fetchRecentExpenses();
    }, []);

    const renderItem = ({ item }) => (
        <View style={styles.recentCard}>
            <Text>₹{item.amount} - {item.category}</Text>
            <Text>{item.date}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Expense</Text>

            <TextInput
                style={styles.input}
                placeholder="Amount"
                keyboardType="numeric"
                value={ExpenseData.amount}
                onChangeText={(text) => handleTextChange("amount", text)}
            />
            <TextInput
                style={styles.input}
                placeholder="Category"
                value={ExpenseData.category}
                onChangeText={(text) => handleTextChange("category", text)}
            />
            <TextInput
                style={styles.desc}
                placeholder="Description"
                textAlignVertical="top"
                multiline
                numberOfLines={4}
                value={ExpenseData.despt}
                onChangeText={(text) => handleTextChange("despt", text)}
            />

            <Text style={styles.dateLabel}>Date: {ExpenseData.date}</Text>

            <Pressable onPress={handleAddExpense}>
                <Text style={styles.btn}>Add Expense</Text>
            </Pressable>

            <Text style={styles.subtitle}>Recent Expenses</Text>
            <FlatList
                data={recentExpenses}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                style={{ marginHorizontal: 20 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingTop: 50
    },
    title: {
        fontSize: 30,
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        alignSelf: 'center',
        height: 50,
        width: 300,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 15,
        backgroundColor: '#fff',
    },
    desc: {
        alignSelf: 'center',
        height: 120,
        width: 300,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 15,
        backgroundColor: '#fff',
    },
    dateLabel: {
        alignSelf: 'center',
        height: 50,
        width: 300,
        textAlign: 'center',
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 15,
        backgroundColor: '#fff',
        lineHeight: 50
    },
    btn: {
        alignSelf: 'center',
        color: "white",
        height: 50,
        width: 200,
        backgroundColor: "#0649bd",
        fontSize: 20,
        textAlign: 'center',
        lineHeight: 50,
        borderRadius: 5,
        marginBottom: 15,
    },
    subtitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginLeft: 20,
        marginBottom: 10
    },
    recentCard: {
        padding: 10,
        backgroundColor: '#e6e6e6',
        marginBottom: 10,
        borderRadius: 8
    }
});

export default Homescreen;
