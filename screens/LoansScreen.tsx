import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import Card from '../components/Card';

const LoansScreen: React.FC = () => {
  const [activeForm, setActiveForm] = useState<'none' | 'get' | 'topup' | 'repay' | 'status'>('none');
  const [formData, setFormData] = useState({
    amount: '',
    purpose: '',
    duration: '',
    accountNumber: '',
    phoneNumber: '',
  });

  const handleFormSubmit = (type: string) => {
    if (!formData.amount || !formData.purpose || !formData.duration) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    
    Alert.alert(
      'Success', 
      `${type} request submitted successfully!\nAmount: KES ${formData.amount}\nPurpose: ${formData.purpose}\nDuration: ${formData.duration} months`,
      [{ text: 'OK', onPress: () => setActiveForm('none') }]
    );
  };

  const renderGetLoanForm = () => (
    <Card style={styles.formCard}>
      <Text style={styles.formTitle}>Get New Loan</Text>
      <TextInput
        style={styles.input}
        placeholder="Loan Amount (KES)"
        value={formData.amount}
        onChangeText={(text) => setFormData({ ...formData, amount: text })}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Loan Purpose"
        value={formData.purpose}
        onChangeText={(text) => setFormData({ ...formData, purpose: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Duration (months)"
        value={formData.duration}
        onChangeText={(text) => setFormData({ ...formData, duration: text })}
        keyboardType="numeric"
      />
      <View style={styles.formButtons}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={() => handleFormSubmit('Loan')}
        >
          <Text style={styles.submitButtonText}>Submit Application</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => setActiveForm('none')}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  const renderTopUpForm = () => (
    <Card style={styles.formCard}>
      <Text style={styles.formTitle}>Top Up Existing Loan</Text>
      <TextInput
        style={styles.input}
        placeholder="Top Up Amount (KES)"
        value={formData.amount}
        onChangeText={(text) => setFormData({ ...formData, amount: text })}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Loan Account Number"
        value={formData.accountNumber}
        onChangeText={(text) => setFormData({ ...formData, accountNumber: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={formData.phoneNumber}
        onChangeText={(text) => setFormData({ ...formData, phoneNumber: text })}
        keyboardType="phone-pad"
      />
      <View style={styles.formButtons}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={() => handleFormSubmit('Top up')}
        >
          <Text style={styles.submitButtonText}>Submit Top Up</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => setActiveForm('none')}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  const renderRepayForm = () => (
    <Card style={styles.formCard}>
      <Text style={styles.formTitle}>Repay Loan</Text>
      <TextInput
        style={styles.input}
        placeholder="Repayment Amount (KES)"
        value={formData.amount}
        onChangeText={(text) => setFormData({ ...formData, amount: text })}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Loan Account Number"
        value={formData.accountNumber}
        onChangeText={(text) => setFormData({ ...formData, accountNumber: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={formData.phoneNumber}
        onChangeText={(text) => setFormData({ ...formData, phoneNumber: text })}
        keyboardType="phone-pad"
      />
      <View style={styles.formButtons}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={() => handleFormSubmit('Repayment')}
        >
          <Text style={styles.submitButtonText}>Submit Repayment</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => setActiveForm('none')}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  const renderLoanStatus = () => (
    <Card style={styles.formCard}>
      <Text style={styles.formTitle}>Check Loan Status</Text>
      <TextInput
        style={styles.input}
        placeholder="Loan Account Number"
        value={formData.accountNumber}
        onChangeText={(text) => setFormData({ ...formData, accountNumber: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={formData.phoneNumber}
        onChangeText={(text) => setFormData({ ...formData, phoneNumber: text })}
        keyboardType="phone-pad"
      />
      <TouchableOpacity 
        style={styles.submitButton}
        onPress={() => {
          Alert.alert(
            'Loan Status',
            'Loan Account: L001234567\nStatus: Active\nAmount: KES 50,000\nRemaining: KES 35,000\nNext Payment: KES 5,000 (Due: 15th Jan 2025)',
            [{ text: 'OK', onPress: () => setActiveForm('none') }]
          );
        }}
      >
        <Text style={styles.submitButtonText}>Check Status</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.cancelButton}
        onPress={() => setActiveForm('none')}
      >
        <Text style={styles.cancelButtonText}>Cancel</Text>
      </TouchableOpacity>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Loan Services</Text>
          <Text style={styles.headerSubtitle}>Family Bank - Your Financial Partner</Text>
        </View>

        {activeForm === 'none' ? (
          <View style={styles.buttonsContainer}>
            <TouchableOpacity 
              style={styles.loanButton}
              onPress={() => setActiveForm('get')}
            >
              <Text style={styles.loanButtonIcon}>💰</Text>
              <Text style={styles.loanButtonTitle}>Get Loan</Text>
              <Text style={styles.loanButtonSubtitle}>Apply for a new loan</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.loanButton}
              onPress={() => setActiveForm('topup')}
            >
              <Text style={styles.loanButtonIcon}>📈</Text>
              <Text style={styles.loanButtonTitle}>Top Up Loan</Text>
              <Text style={styles.loanButtonSubtitle}>Increase existing loan</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.loanButton}
              onPress={() => setActiveForm('repay')}
            >
              <Text style={styles.loanButtonIcon}>💳</Text>
              <Text style={styles.loanButtonTitle}>Repay Loan</Text>
              <Text style={styles.loanButtonSubtitle}>Make loan payments</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.loanButton}
              onPress={() => setActiveForm('status')}
            >
              <Text style={styles.loanButtonIcon}>📊</Text>
              <Text style={styles.loanButtonTitle}>Loan Status</Text>
              <Text style={styles.loanButtonSubtitle}>Check loan details</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.formContainer}>
            {activeForm === 'get' && renderGetLoanForm()}
            {activeForm === 'topup' && renderTopUpForm()}
            {activeForm === 'repay' && renderRepayForm()}
            {activeForm === 'status' && renderLoanStatus()}
          </View>
        )}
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
  header: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#0052CC',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E6F0FF',
  },
  buttonsContainer: {
    padding: 16,
  },
  loanButton: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  loanButtonIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  loanButtonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  loanButtonSubtitle: {
    fontSize: 14,
    color: '#7A7A7A',
    textAlign: 'center',
  },
  formContainer: {
    padding: 16,
  },
  formCard: {
    padding: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#0052CC',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cancelButtonText: {
    color: '#7A7A7A',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default LoansScreen;
