import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { paymentMethods } from '../data/dummyData';
import Card from '../components/Card';
import Button from '../components/Button';

const SendMoneyScreen: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(paymentMethods[0]);
  const [loading, setLoading] = useState(false);

  const quickRecipients = [
    { name: 'Jane Smith', phone: '+254 700 111 111' },
    { name: 'Mike Johnson', phone: '+254 700 222 222' },
    { name: 'Sarah Wilson', phone: '+254 700 333 333' },
  ];

  const handleSendMoney = () => {
    if (!amount || !recipient) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Success!',
        `Successfully sent ${amount} KES to ${recipient}`,
        [
          {
            text: 'OK',
            onPress: () => {
              setAmount('');
              setRecipient('');
            },
          },
        ]
      );
    }, 2000);
  };

  const selectRecipient = (name: string) => {
    setRecipient(name);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Amount Input */}
        <Card style={styles.amountCard}>
          <Text style={styles.sectionTitle}>Amount to Send</Text>
          <View style={styles.amountInputContainer}>
            <Text style={styles.currencySymbol}>KES</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor="#7A7A7A"
              keyboardType="numeric"
              fontSize={32}
              fontWeight="600"
            />
          </View>
        </Card>

        {/* Recipient Input */}
        <Card style={styles.recipientCard}>
          <Text style={styles.sectionTitle}>Recipient</Text>
          <TextInput
            style={styles.recipientInput}
            value={recipient}
            onChangeText={setRecipient}
            placeholder="Enter recipient name or phone number"
            placeholderTextColor="#7A7A7A"
          />
          
          {/* Quick Recipients */}
          <Text style={styles.quickRecipientsTitle}>Quick Recipients</Text>
          <View style={styles.quickRecipients}>
            {quickRecipients.map((person, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickRecipient}
                onPress={() => selectRecipient(person.name)}
              >
                <View style={styles.quickRecipientAvatar}>
                  <Text style={styles.quickRecipientInitial}>
                    {person.name.charAt(0)}
                  </Text>
                </View>
                <View style={styles.quickRecipientInfo}>
                  <Text style={styles.quickRecipientName}>{person.name}</Text>
                  <Text style={styles.quickRecipientPhone}>{person.phone}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Account Selection */}
        <Card style={styles.paymentMethodCard}>
          <Text style={styles.sectionTitle}>Select Account</Text>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethodItem,
                selectedPaymentMethod.id === method.id && styles.selectedPaymentMethod,
              ]}
              onPress={() => setSelectedPaymentMethod(method)}
            >
              <View style={styles.paymentMethodInfo}>
                <Text style={styles.paymentMethodName}>{method.accountType} Account</Text>
                <Text style={styles.paymentMethodLast4}>**** {method.last4}</Text>
                <Text style={styles.accountBalance}>
                  Balance: {new Intl.NumberFormat('en-KE', {
                    style: 'currency',
                    currency: 'KES',
                  }).format(method.balance)}
                </Text>
              </View>
              <View style={styles.paymentMethodRadio}>
                {selectedPaymentMethod.id === method.id && (
                  <View style={styles.radioSelected} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </Card>

        {/* Transaction Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Transaction Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Amount:</Text>
            <Text style={styles.summaryValue}>{amount ? `KES ${amount}` : 'KES 0.00'}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Recipient:</Text>
            <Text style={styles.summaryValue}>{recipient || 'Not specified'}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Account:</Text>
            <Text style={styles.summaryValue}>{selectedPaymentMethod.accountType} Account (****{selectedPaymentMethod.last4})</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Fee:</Text>
            <Text style={styles.summaryValue}>KES 0.00</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>{amount ? `KES ${amount}` : 'KES 0.00'}</Text>
          </View>
        </Card>

        {/* Send Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Send Money"
            onPress={handleSendMoney}
            loading={loading}
            disabled={!amount || !recipient}
            fullWidth
            size="large"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollView: {
    flex: 1,
  },
  amountCard: {
    margin: 16,
    marginBottom: 8,
  },
  recipientCard: {
    margin: 16,
    marginBottom: 8,
  },
  paymentMethodCard: {
    margin: 16,
    marginBottom: 8,
  },
  summaryCard: {
    margin: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1A1A1A',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    color: '#1A1A1A',
  },
  recipientInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1A1A1A',
    marginBottom: 16,
  },
  quickRecipientsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#7A7A7A',
    marginBottom: 12,
  },
  quickRecipients: {
    gap: 8,
  },
  quickRecipient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F5F7FA',
  },
  quickRecipientAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0052CC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  quickRecipientInitial: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  quickRecipientInfo: {
    flex: 1,
  },
  quickRecipientName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  quickRecipientPhone: {
    fontSize: 12,
    color: '#7A7A7A',
  },
  paymentMethodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedPaymentMethod: {
    borderColor: '#0052CC',
    backgroundColor: '#E6F0FF',
  },
  paymentMethodInfo: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  paymentMethodLast4: {
    fontSize: 14,
    color: '#7A7A7A',
  },
  accountBalance: {
    fontSize: 12,
    color: '#0052CC',
    fontWeight: '500',
    marginTop: 2,
  },
  paymentMethodRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0052CC',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#7A7A7A',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 12,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0052CC',
  },
  buttonContainer: {
    margin: 16,
    marginTop: 8,
  },
});

export default SendMoneyScreen;
