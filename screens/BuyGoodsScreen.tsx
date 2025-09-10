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

const BuyGoodsScreen: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [tillNumber, setTillNumber] = useState('');
  const [paybillNumber, setPaybillNumber] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(paymentMethods[0]);
  const [paymentType, setPaymentType] = useState<'buygoods' | 'paybill'>('buygoods');
  const [loading, setLoading] = useState(false);

  const quickTillNumbers = [
    { name: 'Nakumatt Supermarket', till: '123456' },
    { name: 'Uchumi Supermarket', till: '234567' },
    { name: 'Tuskys Supermarket', till: '345678' },
  ];

  const quickPaybills = [
    { name: 'KPLC Electricity', paybill: '888888', account: 'METER123' },
    { name: 'Nairobi Water', paybill: '777777', account: 'ACCOUNT456' },
    { name: 'Safaricom Airtime', paybill: '666666', account: 'PHONE789' },
  ];

  const handlePayment = () => {
    if (!amount) {
      Alert.alert('Error', 'Please enter amount');
      return;
    }

    if (paymentType === 'buygoods' && !tillNumber) {
      Alert.alert('Error', 'Please enter till number');
      return;
    }

    if (paymentType === 'paybill' && (!paybillNumber || !accountNumber)) {
      Alert.alert('Error', 'Please enter paybill number and account number');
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
      const paymentDetails = paymentType === 'buygoods' 
        ? `till number ${tillNumber}`
        : `paybill ${paybillNumber}`;
      
      Alert.alert(
        'Success!',
        `Successfully paid ${amount} KES via ${paymentDetails}`,
        [
          {
            text: 'OK',
            onPress: () => {
              setAmount('');
              setTillNumber('');
              setPaybillNumber('');
              setAccountNumber('');
            },
          },
        ]
      );
    }, 2000);
  };

  const selectQuickTill = (till: string) => {
    setTillNumber(till);
  };

  const selectQuickPaybill = (paybill: string, account: string) => {
    setPaybillNumber(paybill);
    setAccountNumber(account);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Payment Type Selector */}
        <Card style={styles.paymentTypeCard}>
          <Text style={styles.sectionTitle}>Payment Type</Text>
          <View style={styles.paymentTypeSelector}>
            <TouchableOpacity
              style={[
                styles.paymentTypeButton,
                paymentType === 'buygoods' && styles.selectedPaymentType,
              ]}
              onPress={() => setPaymentType('buygoods')}
            >
              <Text
                style={[
                  styles.paymentTypeText,
                  paymentType === 'buygoods' && styles.selectedPaymentTypeText,
                ]}
              >
                Buy Goods
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.paymentTypeButton,
                paymentType === 'paybill' && styles.selectedPaymentType,
              ]}
              onPress={() => setPaymentType('paybill')}
            >
              <Text
                style={[
                  styles.paymentTypeText,
                  paymentType === 'paybill' && styles.selectedPaymentTypeText,
                ]}
              >
                Paybill
              </Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Amount Input */}
        <Card style={styles.amountCard}>
          <Text style={styles.sectionTitle}>Amount to Pay</Text>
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

        {/* Buy Goods Section */}
        {paymentType === 'buygoods' && (
          <Card style={styles.tillCard}>
            <Text style={styles.sectionTitle}>Till Number</Text>
            <TextInput
              style={styles.tillInput}
              value={tillNumber}
              onChangeText={setTillNumber}
              placeholder="Enter till number"
              placeholderTextColor="#7A7A7A"
              keyboardType="numeric"
            />
            
            {/* Quick Till Numbers */}
            <Text style={styles.quickTitle}>Quick Till Numbers</Text>
            <View style={styles.quickTills}>
              {quickTillNumbers.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.quickTill}
                  onPress={() => selectQuickTill(item.till)}
                >
                  <View style={styles.quickTillIcon}>
                    <Text style={styles.quickTillEmoji}>🏪</Text>
                  </View>
                  <View style={styles.quickTillInfo}>
                    <Text style={styles.quickTillName}>{item.name}</Text>
                    <Text style={styles.quickTillNumber}>Till: {item.till}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </Card>
        )}

        {/* Paybill Section */}
        {paymentType === 'paybill' && (
          <Card style={styles.paybillCard}>
            <Text style={styles.sectionTitle}>Paybill Details</Text>
            
            <TextInput
              style={styles.paybillInput}
              value={paybillNumber}
              onChangeText={setPaybillNumber}
              placeholder="Enter paybill number"
              placeholderTextColor="#7A7A7A"
              keyboardType="numeric"
            />
            
            <TextInput
              style={styles.accountInput}
              value={accountNumber}
              onChangeText={setAccountNumber}
              placeholder="Enter account number"
              placeholderTextColor="#7A7A7A"
            />
            
            {/* Quick Paybills */}
            <Text style={styles.quickTitle}>Quick Paybills</Text>
            <View style={styles.quickPaybills}>
              {quickPaybills.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.quickPaybill}
                  onPress={() => selectQuickPaybill(item.paybill, item.account)}
                >
                  <View style={styles.quickPaybillIcon}>
                    <Text style={styles.quickPaybillEmoji}>📄</Text>
                  </View>
                  <View style={styles.quickPaybillInfo}>
                    <Text style={styles.quickPaybillName}>{item.name}</Text>
                    <Text style={styles.quickPaybillNumber}>Paybill: {item.paybill}</Text>
                    <Text style={styles.quickPaybillAccount}>Account: {item.account}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </Card>
        )}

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
            <Text style={styles.summaryLabel}>Payment Type:</Text>
            <Text style={styles.summaryValue}>
              {paymentType === 'buygoods' ? 'Buy Goods' : 'Paybill'}
            </Text>
          </View>
          {paymentType === 'buygoods' && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Till Number:</Text>
              <Text style={styles.summaryValue}>{tillNumber || 'Not specified'}</Text>
            </View>
          )}
          {paymentType === 'paybill' && (
            <>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Paybill:</Text>
                <Text style={styles.summaryValue}>{paybillNumber || 'Not specified'}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Account:</Text>
                <Text style={styles.summaryValue}>{accountNumber || 'Not specified'}</Text>
              </View>
            </>
          )}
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

        {/* Pay Button */}
        <View style={styles.buttonContainer}>
          <Button
            title={paymentType === 'buygoods' ? 'Buy Goods' : 'Pay Bill'}
            onPress={handlePayment}
            loading={loading}
            disabled={!amount || (paymentType === 'buygoods' && !tillNumber) || (paymentType === 'paybill' && (!paybillNumber || !accountNumber))}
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
  paymentTypeCard: {
    margin: 16,
    marginBottom: 8,
  },
  amountCard: {
    margin: 16,
    marginBottom: 8,
  },
  tillCard: {
    margin: 16,
    marginBottom: 8,
  },
  paybillCard: {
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
  paymentTypeSelector: {
    flexDirection: 'row',
    gap: 12,
  },
  paymentTypeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  selectedPaymentType: {
    backgroundColor: '#0052CC',
    borderColor: '#0052CC',
  },
  paymentTypeText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#7A7A7A',
  },
  selectedPaymentTypeText: {
    color: '#FFFFFF',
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
  tillInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1A1A1A',
    marginBottom: 16,
  },
  paybillInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1A1A1A',
    marginBottom: 12,
  },
  accountInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1A1A1A',
    marginBottom: 16,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#7A7A7A',
    marginBottom: 12,
  },
  quickTills: {
    gap: 8,
  },
  quickTill: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F5F7FA',
  },
  quickTillIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  quickTillEmoji: {
    fontSize: 18,
  },
  quickTillInfo: {
    flex: 1,
  },
  quickTillName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  quickTillNumber: {
    fontSize: 12,
    color: '#7A7A7A',
  },
  quickPaybills: {
    gap: 8,
  },
  quickPaybill: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F5F7FA',
  },
  quickPaybillIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  quickPaybillEmoji: {
    fontSize: 18,
  },
  quickPaybillInfo: {
    flex: 1,
  },
  quickPaybillName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  quickPaybillNumber: {
    fontSize: 12,
    color: '#7A7A7A',
    marginBottom: 2,
  },
  quickPaybillAccount: {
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

export default BuyGoodsScreen;
