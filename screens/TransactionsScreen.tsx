import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { transactions } from '../data/dummyData';
import Card from '../components/Card';

const TransactionsScreen: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'sent' | 'received' | 'payment'>('all');
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  });
  const [showMonthPicker, setShowMonthPicker] = useState(false);

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'sent', label: 'Sent' },
    { key: 'received', label: 'Received' },
    { key: 'payment', label: 'Payments' },
  ];

  // Generate months for the last 2 years
  const generateMonths = () => {
    const months = [];
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    for (let year = currentYear - 1; year <= currentYear; year++) {
      for (let month = 0; month < 12; month++) {
        // Skip future months
        if (year === currentYear && month > currentMonth) continue;
        
        const monthName = new Date(year, month).toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        });
        months.push(monthName);
      }
    }
    return months.reverse(); // Most recent first
  };

  const months = generateMonths();

  const filteredTransactions = transactions.filter((transaction) => {
    if (selectedFilter === 'all') return true;
    return transaction.type === selectedFilter;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'sent':
        return '📤';
      case 'received':
        return '📥';
      case 'payment':
        return '💳';
      default:
        return '💰';
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'sent':
      case 'payment':
        return '#FF3B30';
      case 'received':
        return '#00A86B';
      default:
        return '#1A1A1A';
    }
  };

  const calculateMonthlyStats = () => {
    const monthlyTransactions = filteredTransactions.filter((t) => {
      const transactionMonth = new Date(t.date).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      });
      return transactionMonth === selectedMonth;
    });

    const totalSent = monthlyTransactions
      .filter((t) => t.type === 'sent' || t.type === 'payment')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalReceived = monthlyTransactions
      .filter((t) => t.type === 'received')
      .reduce((sum, t) => sum + t.amount, 0);

    return { totalSent, totalReceived };
  };

  const { totalSent, totalReceived } = calculateMonthlyStats();

  const renderTransaction = ({ item }: { item: any }) => (
    <Card style={styles.transactionCard}>
      <View style={styles.transactionRow}>
        <View style={styles.transactionIcon}>
          <Text style={styles.transactionEmoji}>
            {getTransactionIcon(item.type)}
          </Text>
        </View>
        <View style={styles.transactionDetails}>
          <Text style={styles.transactionTitle}>{item.recipient}</Text>
          <Text style={styles.transactionDescription}>
            {item.description}
          </Text>
          <Text style={styles.transactionDate}>
            {formatDate(item.date)}
          </Text>
        </View>
        <View style={styles.transactionAmount}>
          <Text
            style={[
              styles.amountText,
              { color: getTransactionColor(item.type) },
            ]}
          >
            {item.type === 'sent' || item.type === 'payment' ? '-' : '+'}
            {formatCurrency(item.amount)}
          </Text>
          <Text style={styles.transactionStatus}>{item.status}</Text>
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Month Selector */}
        <Card style={styles.monthSelectorCard}>
          <Text style={styles.sectionTitle}>Select Month</Text>
          <TouchableOpacity
            style={styles.monthDropdownButton}
            onPress={() => setShowMonthPicker(!showMonthPicker)}
          >
            <Text style={styles.monthDropdownText}>{selectedMonth}</Text>
            <Text style={styles.monthDropdownIcon}>
              {showMonthPicker ? '▲' : '▼'}
            </Text>
          </TouchableOpacity>
          
          {showMonthPicker && (
            <View style={styles.monthDropdown}>
              <ScrollView style={styles.monthDropdownList} showsVerticalScrollIndicator={false}>
                {months.map((month) => (
                  <TouchableOpacity
                    key={month}
                    style={[
                      styles.monthDropdownItem,
                      selectedMonth === month && styles.selectedMonthDropdownItem,
                    ]}
                    onPress={() => {
                      setSelectedMonth(month);
                      setShowMonthPicker(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.monthDropdownItemText,
                        selectedMonth === month && styles.selectedMonthDropdownItemText,
                      ]}
                    >
                      {month}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </Card>

        {/* Monthly Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Monthly Summary</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Sent</Text>
              <Text style={styles.summaryAmountSent}>
                {formatCurrency(totalSent)}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Received</Text>
              <Text style={styles.summaryAmountReceived}>
                {formatCurrency(totalReceived)}
              </Text>
            </View>
          </View>
        </Card>

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter.key}
                style={[
                  styles.filterButton,
                  selectedFilter === filter.key && styles.selectedFilterButton,
                ]}
                onPress={() => setSelectedFilter(filter.key as any)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    selectedFilter === filter.key && styles.selectedFilterButtonText,
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Transactions List */}
        <View style={styles.transactionsContainer}>
          <Text style={styles.transactionsTitle}>
            {selectedFilter === 'all' ? 'All Transactions' : `${selectedFilter.charAt(0).toUpperCase() + selectedFilter.slice(1)} Transactions`}
          </Text>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <View key={transaction.id}>
                {renderTransaction({ item: transaction })}
              </View>
            ))
          ) : (
            <Card style={styles.emptyStateCard}>
              <Text style={styles.emptyStateText}>No transactions found</Text>
              <Text style={styles.emptyStateSubtext}>
                Try changing your filters or select a different month
              </Text>
            </Card>
          )}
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
  monthSelectorCard: {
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
  monthDropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
  },
  monthDropdownText: {
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  monthDropdownIcon: {
    fontSize: 12,
    color: '#7A7A7A',
  },
  monthDropdown: {
    marginTop: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    maxHeight: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  monthDropdownList: {
    padding: 4,
  },
  monthDropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 4,
  },
  selectedMonthDropdownItem: {
    backgroundColor: '#E6F0FF',
  },
  monthDropdownItemText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  selectedMonthDropdownItemText: {
    color: '#0052CC',
    fontWeight: '600',
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F5F7FA',
    borderRadius: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#7A7A7A',
    marginBottom: 8,
  },
  summaryAmountSent: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FF3B30',
  },
  summaryAmountReceived: {
    fontSize: 18,
    fontWeight: '600',
    color: '#00A86B',
  },
  filterContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  selectedFilterButton: {
    backgroundColor: '#0052CC',
    borderColor: '#0052CC',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#7A7A7A',
    fontWeight: '500',
  },
  selectedFilterButtonText: {
    color: '#FFFFFF',
  },
  transactionsContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  transactionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  transactionCard: {
    marginBottom: 8,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  transactionEmoji: {
    fontSize: 18,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  transactionDescription: {
    fontSize: 14,
    color: '#7A7A7A',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#7A7A7A',
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  transactionStatus: {
    fontSize: 12,
    color: '#7A7A7A',
    textTransform: 'capitalize',
  },
  emptyStateCard: {
    alignItems: 'center',
    padding: 32,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#7A7A7A',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#7A7A7A',
    textAlign: 'center',
  },
});

export default TransactionsScreen;
