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

interface InsurancePolicy {
  id: string;
  type: 'health' | 'life' | 'auto' | 'home' | 'business';
  provider: string;
  policyNumber: string;
  startDate: string;
  endDate: string;
  premium: number;
  coverage: number;
  status: 'active' | 'expired' | 'pending';
  nextPayment: string;
}

const InsuranceScreen: React.FC = () => {
  const [activeForm, setActiveForm] = useState<'none' | 'quote' | 'claim'>('none');
  const [selectedPolicy, setSelectedPolicy] = useState<InsurancePolicy | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    insuranceType: 'health' as 'health' | 'life' | 'auto' | 'home' | 'business',
    amount: '',
    description: '',
  });

  const [policies, setPolicies] = useState<InsurancePolicy[]>([
    {
      id: '1',
      type: 'health',
      provider: 'Family Health Insurance',
      policyNumber: 'FH001234567',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      premium: 15000,
      coverage: 500000,
      status: 'active',
      nextPayment: '2025-02-01',
    },
    {
      id: '2',
      type: 'auto',
      provider: 'SafeDrive Insurance',
      policyNumber: 'SD789012345',
      startDate: '2024-06-01',
      endDate: '2025-05-31',
      premium: 25000,
      coverage: 1000000,
      status: 'active',
      nextPayment: '2025-02-01',
    },
    {
      id: '3',
      type: 'life',
      provider: 'Family Life Assurance',
      policyNumber: 'FL456789012',
      startDate: '2023-03-01',
      endDate: '2028-02-28',
      premium: 30000,
      coverage: 2000000,
      status: 'active',
      nextPayment: '2025-02-01',
    },
  ]);

  const handleGetQuote = () => {
    if (!formData.name || !formData.phone || !formData.email || !formData.amount) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert(
      'Quote Request Submitted',
      `Thank you ${formData.name}! We'll contact you at ${formData.phone} within 24 hours with your ${formData.insuranceType} insurance quote.`,
      [{ text: 'OK', onPress: () => setActiveForm('none') }]
    );
  };

  const handleSubmitClaim = () => {
    if (!formData.name || !formData.description) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert(
      'Claim Submitted',
      'Your claim has been submitted successfully. Our team will review it and contact you within 48 hours.',
      [{ text: 'OK', onPress: () => setActiveForm('none') }]
    );
  };

  const getInsuranceIcon = (type: string) => {
    switch (type) {
      case 'health':
        return '🏥';
      case 'life':
        return '💝';
      case 'auto':
        return '🚗';
      case 'home':
        return '🏠';
      case 'business':
        return '💼';
      default:
        return '🛡️';
    }
  };

  const getInsuranceColor = (type: string) => {
    switch (type) {
      case 'health':
        return '#00A86B';
      case 'life':
        return '#FF6B35';
      case 'auto':
        return '#0052CC';
      case 'home':
        return '#8B5CF6';
      case 'business':
        return '#F59E0B';
      default:
        return '#0052CC';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#00A86B';
      case 'expired':
        return '#FF3B30';
      case 'pending':
        return '#F59E0B';
      default:
        return '#7A7A7A';
    }
  };

  const renderGetQuoteForm = () => (
    <Card style={styles.formCard}>
      <Text style={styles.formTitle}>Get Insurance Quote</Text>
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={formData.name}
        onChangeText={(text) => setFormData({ ...formData, name: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={formData.phone}
        onChangeText={(text) => setFormData({ ...formData, phone: text })}
        keyboardType="phone-pad"
      />
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={formData.email}
        onChangeText={(text) => setFormData({ ...formData, email: text })}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Coverage Amount (KES)"
        value={formData.amount}
        onChangeText={(text) => setFormData({ ...formData, amount: text })}
        keyboardType="numeric"
      />
      
      <Text style={styles.formSubtitle}>Select Insurance Type:</Text>
      <View style={styles.insuranceTypeSelector}>
        {(['health', 'life', 'auto', 'home', 'business'] as const).map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.typeButton,
              formData.insuranceType === type && { backgroundColor: getInsuranceColor(type) }
            ]}
            onPress={() => setFormData({ ...formData, insuranceType: type })}
          >
            <Text style={styles.typeButtonIcon}>{getInsuranceIcon(type)}</Text>
            <Text style={[
              styles.typeButtonText,
              formData.insuranceType === type && styles.typeButtonTextActive
            ]}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.formButtons}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleGetQuote}
        >
          <Text style={styles.submitButtonText}>Get Quote</Text>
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

  const renderSubmitClaimForm = () => (
    <Card style={styles.formCard}>
      <Text style={styles.formTitle}>Submit Insurance Claim</Text>
      <TextInput
        style={styles.input}
        placeholder="Policy Holder Name"
        value={formData.name}
        onChangeText={(text) => setFormData({ ...formData, name: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Claim Description"
        value={formData.description}
        onChangeText={(text) => setFormData({ ...formData, description: text })}
        multiline
        numberOfLines={4}
        style={[styles.input, styles.textArea]}
      />
      
      <Text style={styles.formSubtitle}>Select Insurance Type:</Text>
      <View style={styles.insuranceTypeSelector}>
        {(['health', 'life', 'auto', 'home', 'business'] as const).map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.typeButton,
              formData.insuranceType === type && { backgroundColor: getInsuranceColor(type) }
            ]}
            onPress={() => setFormData({ ...formData, insuranceType: type })}
          >
            <Text style={styles.typeButtonIcon}>{getInsuranceIcon(type)}</Text>
            <Text style={[
              styles.typeButtonText,
              formData.insuranceType === type && styles.typeButtonTextActive
            ]}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.formButtons}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleSubmitClaim}
        >
          <Text style={styles.submitButtonText}>Submit Claim</Text>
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

  const renderPolicyCard = (policy: InsurancePolicy) => (
    <Card key={policy.id} style={styles.policyCard}>
      <View style={styles.policyHeader}>
        <View style={styles.policyIcon}>
          <Text style={styles.policyIconText}>{getInsuranceIcon(policy.type)}</Text>
        </View>
        <View style={styles.policyInfo}>
          <Text style={styles.policyType}>{policy.type.toUpperCase()}</Text>
          <Text style={styles.policyProvider}>{policy.provider}</Text>
          <Text style={styles.policyNumber}>Policy: {policy.policyNumber}</Text>
        </View>
        <View style={[
          styles.statusBadge,
          { backgroundColor: getStatusColor(policy.status) }
        ]}>
          <Text style={styles.statusText}>{policy.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.policyDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Coverage:</Text>
          <Text style={styles.detailValue}>KES {policy.coverage.toLocaleString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Premium:</Text>
          <Text style={styles.detailValue}>KES {policy.premium.toLocaleString()}/year</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Valid Until:</Text>
          <Text style={styles.detailValue}>{policy.endDate}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Next Payment:</Text>
          <Text style={styles.detailValue}>{policy.nextPayment}</Text>
        </View>
      </View>

      <View style={styles.policyActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>View Details</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Make Payment</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Insurance Services</Text>
          <Text style={styles.headerSubtitle}>Family Bank - Protect What Matters</Text>
        </View>

        {activeForm === 'none' ? (
          <>
            <View style={styles.summarySection}>
              <Card style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>Insurance Overview</Text>
                <View style={styles.summaryStats}>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryNumber}>{policies.length}</Text>
                    <Text style={styles.summaryLabel}>Active Policies</Text>
                  </View>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryNumber}>
                      {policies.reduce((sum, p) => sum + p.coverage, 0).toLocaleString()}
                    </Text>
                    <Text style={styles.summaryLabel}>Total Coverage (KES)</Text>
                  </View>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryNumber}>
                      {policies.reduce((sum, p) => sum + p.premium, 0).toLocaleString()}
                    </Text>
                    <Text style={styles.summaryLabel}>Annual Premium (KES)</Text>
                  </View>
                </View>
              </Card>
            </View>

            <View style={styles.actionsSection}>
              <TouchableOpacity 
                style={styles.actionButtonLarge}
                onPress={() => setActiveForm('quote')}
              >
                <Text style={styles.actionButtonIcon}>📋</Text>
                <Text style={styles.actionButtonTitle}>Get Insurance Quote</Text>
                <Text style={styles.actionButtonSubtitle}>Compare rates and coverage</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButtonLarge}
                onPress={() => setActiveForm('claim')}
              >
                <Text style={styles.actionButtonIcon}>📝</Text>
                <Text style={styles.actionButtonTitle}>Submit Claim</Text>
                <Text style={styles.actionButtonSubtitle}>File insurance claims easily</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.policiesSection}>
              <Text style={styles.sectionTitle}>Your Insurance Policies</Text>
              {policies.map(renderPolicyCard)}
            </View>
          </>
        ) : (
          <View style={styles.formContainer}>
            {activeForm === 'quote' && renderGetQuoteForm()}
            {activeForm === 'claim' && renderSubmitClaimForm()}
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
  summarySection: {
    padding: 16,
  },
  summaryCard: {
    padding: 20,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
    textAlign: 'center',
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryStat: {
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#7A7A7A',
    textAlign: 'center',
  },
  actionsSection: {
    padding: 16,
    gap: 16,
  },
  actionButtonLarge: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  actionButtonIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  actionButtonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  actionButtonSubtitle: {
    fontSize: 14,
    color: '#7A7A7A',
    textAlign: 'center',
  },
  policiesSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  policyCard: {
    marginBottom: 16,
    padding: 16,
  },
  policyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  policyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  policyIconText: {
    fontSize: 24,
  },
  policyInfo: {
    flex: 1,
  },
  policyType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  policyProvider: {
    fontSize: 14,
    color: '#7A7A7A',
    marginBottom: 2,
  },
  policyNumber: {
    fontSize: 12,
    color: '#7A7A7A',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  policyDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#7A7A7A',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  policyActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#0052CC',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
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
  formSubtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 12,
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
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  insuranceTypeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F5F7FA',
    minWidth: 80,
  },
  typeButtonIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  typeButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#7A7A7A',
  },
  typeButtonTextActive: {
    color: '#FFFFFF',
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

export default InsuranceScreen;
