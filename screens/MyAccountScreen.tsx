import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Card from '../components/Card';

interface BankAccount {
  id: string;
  accountNumber: string;
  accountType: 'savings' | 'current' | 'fixed' | 'business';
  accountName: string;
  balance: number;
  currency: string;
  status: 'active' | 'frozen' | 'closed';
  lastTransaction: string;
  monthlyLimit: number;
  dailyLimit: number;
}

const MyAccountScreen: React.FC = () => {
  const [selectedAccount, setSelectedAccount] = useState<BankAccount | null>(null);

  const [accounts, setAccounts] = useState<BankAccount[]>([
    {
      id: '1',
      accountNumber: '1234567890',
      accountType: 'savings',
      accountName: 'Personal Savings',
      balance: 125000,
      currency: 'KES',
      status: 'active',
      lastTransaction: '2025-01-15',
      monthlyLimit: 500000,
      dailyLimit: 50000,
    },
    {
      id: '2',
      accountNumber: '0987654321',
      accountType: 'current',
      accountName: 'Business Account',
      balance: 750000,
      currency: 'KES',
      status: 'active',
      lastTransaction: '2025-01-14',
      monthlyLimit: 2000000,
      dailyLimit: 200000,
    },
    {
      id: '3',
      accountNumber: '1122334455',
      accountType: 'fixed',
      accountName: 'Fixed Deposit',
      balance: 1000000,
      currency: 'KES',
      status: 'active',
      lastTransaction: '2024-12-01',
      monthlyLimit: 0,
      dailyLimit: 0,
    },
  ]);

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'savings':
        return '💰';
      case 'current':
        return '🏢';
      case 'fixed':
        return '🔒';
      case 'business':
        return '💼';
      default:
        return '🏦';
    }
  };

  const getAccountColor = (type: string) => {
    switch (type) {
      case 'savings':
        return '#00A86B';
      case 'current':
        return '#0052CC';
      case 'fixed':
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
      case 'frozen':
        return '#F59E0B';
      case 'closed':
        return '#FF3B30';
      default:
        return '#7A7A7A';
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const showAccountDetails = (account: BankAccount) => {
    setSelectedAccount(selectedAccount?.id === account.id ? null : account);
  };

  const renderAccountCard = (account: BankAccount) => (
    <Card key={account.id} style={styles.accountCard}>
      <View style={styles.accountHeader}>
        <View style={styles.accountIcon}>
          <Text style={styles.accountIconText}>{getAccountIcon(account.accountType)}</Text>
        </View>
        <View style={styles.accountInfo}>
          <Text style={styles.accountName}>{account.accountName}</Text>
          <Text style={styles.accountNumber}>Account: {account.accountNumber}</Text>
          <View style={[
            styles.accountTypeBadge,
            { backgroundColor: getAccountColor(account.accountType) }
          ]}>
            <Text style={styles.accountTypeText}>
              {account.accountType.toUpperCase()}
            </Text>
          </View>
        </View>
        <View style={[
          styles.statusBadge,
          { backgroundColor: getStatusColor(account.status) }
        ]}>
          <Text style={styles.statusText}>{account.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.balanceSection}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balanceAmount}>
          {formatCurrency(account.balance, account.currency)}
        </Text>
      </View>

      {selectedAccount?.id === account.id && (
        <View style={styles.accountDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Last Transaction:</Text>
            <Text style={styles.detailValue}>{account.lastTransaction}</Text>
          </View>
          {account.monthlyLimit > 0 && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Monthly Limit:</Text>
              <Text style={styles.detailValue}>
                {formatCurrency(account.monthlyLimit, account.currency)}
              </Text>
            </View>
          )}
          {account.dailyLimit > 0 && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Daily Limit:</Text>
              <Text style={styles.detailValue}>
                {formatCurrency(account.dailyLimit, account.currency)}
              </Text>
            </View>
          )}
        </View>
      )}

      <View style={styles.accountActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => showAccountDetails(account)}
        >
          <Text style={styles.actionButtonText}>
            {selectedAccount?.id === account.id ? 'Hide Details' : 'View Details'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Transfer</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Statement</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const activeAccounts = accounts.filter(account => account.status === 'active').length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Accounts</Text>
          <Text style={styles.headerSubtitle}>Family Bank - Account Overview</Text>
        </View>

        <View style={styles.summarySection}>
          <Card style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Accounts Summary</Text>
            <View style={styles.summaryStats}>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryNumber}>{accounts.length}</Text>
                <Text style={styles.summaryLabel}>Total Accounts</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryNumber}>{activeAccounts}</Text>
                <Text style={styles.summaryLabel}>Active Accounts</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryNumber}>
                  {formatCurrency(totalBalance, 'KES')}
                </Text>
                <Text style={styles.summaryLabel}>Total Balance</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.accountsSection}>
          <Text style={styles.sectionTitle}>Your Accounts</Text>
          {accounts.map(renderAccountCard)}
        </View>

        <View style={styles.helpSection}>
          <Card style={styles.helpCard}>
            <Text style={styles.helpTitle}>Need Help?</Text>
            <Text style={styles.helpText}>
              • View account details and transaction history{'\n'}
              • Transfer funds between your accounts{'\n'}
              • Download monthly statements{'\n'}
              • Contact Family Bank support
            </Text>
            <TouchableOpacity style={styles.helpButton}>
              <Text style={styles.helpButtonText}>Contact Support</Text>
            </TouchableOpacity>
          </Card>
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
  accountsSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  accountCard: {
    marginBottom: 16,
    padding: 16,
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  accountIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  accountIconText: {
    fontSize: 24,
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  accountNumber: {
    fontSize: 14,
    color: '#7A7A7A',
    marginBottom: 8,
  },
  accountTypeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  accountTypeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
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
  balanceSection: {
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#7A7A7A',
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0052CC',
  },
  accountDetails: {
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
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
  accountActions: {
    flexDirection: 'row',
    gap: 8,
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
  helpSection: {
    padding: 16,
  },
  helpCard: {
    padding: 20,
    alignItems: 'center',
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  helpText: {
    fontSize: 14,
    color: '#7A7A7A',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  helpButton: {
    backgroundColor: '#0052CC',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  helpButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default MyAccountScreen;
