import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';
import Card from '../components/Card';

interface BankCard {
  id: string;
  cardNumber: string;
  cardType: 'debit' | 'credit';
  cardBrand: 'visa' | 'mastercard';
  expiryDate: string;
  cardholderName: string;
  isActive: boolean;
  dailyLimit: number;
  monthlyLimit: number;
  currentBalance: number;
}

const ManageCardsScreen: React.FC = () => {
  const [cards, setCards] = useState<BankCard[]>([
    {
      id: '1',
      cardNumber: '**** **** **** 1234',
      cardType: 'debit',
      cardBrand: 'visa',
      expiryDate: '12/26',
      cardholderName: 'John Doe',
      isActive: true,
      dailyLimit: 50000,
      monthlyLimit: 500000,
      currentBalance: 125000,
    },
    {
      id: '2',
      cardNumber: '**** **** **** 5678',
      cardType: 'credit',
      cardBrand: 'mastercard',
      expiryDate: '08/27',
      cardholderName: 'John Doe',
      isActive: true,
      dailyLimit: 100000,
      monthlyLimit: 1000000,
      currentBalance: 75000,
    },
  ]);

  const [selectedCard, setSelectedCard] = useState<BankCard | null>(null);

  const toggleCardStatus = (cardId: string) => {
    setCards(cards.map(card => 
      card.id === cardId 
        ? { ...card, isActive: !card.isActive }
        : card
    ));
  };

  const blockCard = (cardId: string) => {
    Alert.alert(
      'Block Card',
      'Are you sure you want to block this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Block', 
          style: 'destructive',
          onPress: () => {
            setCards(cards.map(card => 
              card.id === cardId 
                ? { ...card, isActive: false }
                : card
            ));
            Alert.alert('Success', 'Card blocked successfully');
          }
        }
      ]
    );
  };

  const unblockCard = (cardId: string) => {
    Alert.alert(
      'Unblock Card',
      'Are you sure you want to unblock this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Unblock', 
          onPress: () => {
            setCards(cards.map(card => 
              card.id === cardId 
                ? { ...card, isActive: true }
                : card
            ));
            Alert.alert('Success', 'Card unblocked successfully');
          }
        }
      ]
    );
  };

  const showCardDetails = (card: BankCard) => {
    setSelectedCard(selectedCard?.id === card.id ? null : card);
  };

  const getCardBrandIcon = (brand: string) => {
    switch (brand) {
      case 'visa':
        return '💳';
      case 'mastercard':
        return '💳';
      default:
        return '💳';
    }
  };

  const getCardTypeColor = (type: string) => {
    switch (type) {
      case 'debit':
        return '#00A86B';
      case 'credit':
        return '#FF6B35';
      default:
        return '#0052CC';
    }
  };

  const renderCard = (card: BankCard) => (
    <Card key={card.id} style={styles.cardItem}>
      <View style={styles.cardHeader}>
        <View style={styles.cardInfo}>
          <View style={styles.cardNumberRow}>
            <Text style={styles.cardNumber}>{card.cardNumber}</Text>
            <View style={[
              styles.cardTypeBadge,
              { backgroundColor: getCardTypeColor(card.cardType) }
            ]}>
              <Text style={styles.cardTypeText}>
                {card.cardType.toUpperCase()}
              </Text>
            </View>
          </View>
          <Text style={styles.cardholderName}>{card.cardholderName}</Text>
          <Text style={styles.expiryDate}>Expires: {card.expiryDate}</Text>
        </View>
        <View style={styles.cardBrand}>
          <Text style={styles.cardBrandIcon}>{getCardBrandIcon(card.cardBrand)}</Text>
        </View>
      </View>

      <View style={styles.cardStatus}>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Status:</Text>
          <View style={styles.statusIndicator}>
            <View style={[
              styles.statusDot,
              card.isActive ? styles.statusActive : styles.statusInactive
            ]} />
            <Text style={[
              styles.statusText,
              card.isActive ? styles.statusTextActive : styles.statusTextInactive
            ]}>
              {card.isActive ? 'Active' : 'Blocked'}
            </Text>
          </View>
        </View>
      </View>

      {selectedCard?.id === card.id && (
        <View style={styles.cardDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Daily Limit:</Text>
            <Text style={styles.detailValue}>KES {card.dailyLimit.toLocaleString()}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Monthly Limit:</Text>
            <Text style={styles.detailValue}>KES {card.monthlyLimit.toLocaleString()}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Current Balance:</Text>
            <Text style={styles.detailValue}>KES {card.currentBalance.toLocaleString()}</Text>
          </View>
        </View>
      )}

      <View style={styles.cardActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => showCardDetails(card)}
        >
          <Text style={styles.actionButtonText}>
            {selectedCard?.id === card.id ? 'Hide Details' : 'View Details'}
          </Text>
        </TouchableOpacity>
        
        {card.isActive ? (
          <TouchableOpacity
            style={[styles.actionButton, styles.blockButton]}
            onPress={() => blockCard(card.id)}
          >
            <Text style={styles.blockButtonText}>Block Card</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.actionButton, styles.unblockButton]}
            onPress={() => unblockCard(card.id)}
          >
            <Text style={styles.unblockButtonText}>Unblock Card</Text>
          </TouchableOpacity>
        )}
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Manage Cards</Text>
          <Text style={styles.headerSubtitle}>Family Bank - Secure Card Management</Text>
        </View>

        <View style={styles.summarySection}>
          <Card style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Cards Overview</Text>
            <View style={styles.summaryStats}>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryNumber}>{cards.length}</Text>
                <Text style={styles.summaryLabel}>Total Cards</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryNumber}>
                  {cards.filter(c => c.isActive).length}
                </Text>
                <Text style={styles.summaryLabel}>Active Cards</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryNumber}>
                  {cards.filter(c => c.cardType === 'debit').length}
                </Text>
                <Text style={styles.summaryLabel}>Debit Cards</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryNumber}>
                  {cards.filter(c => c.cardType === 'credit').length}
                </Text>
                <Text style={styles.summaryLabel}>Credit Cards</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.cardsSection}>
          <Text style={styles.sectionTitle}>Your Cards</Text>
          {cards.map(renderCard)}
        </View>

        <View style={styles.helpSection}>
          <Card style={styles.helpCard}>
            <Text style={styles.helpTitle}>Need Help?</Text>
            <Text style={styles.helpText}>
              • Block your card immediately if lost or stolen{'\n'}
              • View transaction limits and current balance{'\n'}
              • Contact Family Bank support for assistance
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
    flexWrap: 'wrap',
  },
  summaryStat: {
    alignItems: 'center',
    marginBottom: 12,
    minWidth: 80,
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
  cardsSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  cardItem: {
    marginBottom: 16,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardNumberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginRight: 12,
  },
  cardTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cardTypeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  cardholderName: {
    fontSize: 16,
    color: '#7A7A7A',
    marginBottom: 4,
  },
  expiryDate: {
    fontSize: 14,
    color: '#7A7A7A',
  },
  cardBrand: {
    alignItems: 'center',
  },
  cardBrandIcon: {
    fontSize: 32,
  },
  cardStatus: {
    marginBottom: 16,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusLabel: {
    fontSize: 14,
    color: '#7A7A7A',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusActive: {
    backgroundColor: '#00A86B',
  },
  statusInactive: {
    backgroundColor: '#FF3B30',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  statusTextActive: {
    color: '#00A86B',
  },
  statusTextInactive: {
    color: '#FF3B30',
  },
  cardDetails: {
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
  cardActions: {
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
  blockButton: {
    backgroundColor: '#FF3B30',
  },
  blockButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  unblockButton: {
    backgroundColor: '#00A86B',
  },
  unblockButtonText: {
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

export default ManageCardsScreen;
