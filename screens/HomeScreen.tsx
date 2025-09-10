import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
} from 'react-native';
import { userData, quickActions, transactions } from '../data/dummyData';
import Card from '../components/Card';

// Navigation types
type RootStackParamList = {
  Home: undefined;
  MyAccount: undefined;
  Loans: undefined;
  Goals: undefined;
  ManageCards: undefined;
  Insurance: undefined;
  Settings: undefined;
};

interface HomeScreenProps {
  navigation: any; // Using any for simplicity, but you can define proper navigation types
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
  const [isAccountNumberVisible, setIsAccountNumberVisible] = useState(false);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  

  
  // Pulse animation for security badge
  const pulseAnim = useRef(new Animated.Value(1)).current;
  

  

  
  // Shimmer animation for balance
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  
  // Premium animations for Dribbble-level feel
  const cardScaleAnim = useRef(new Animated.Value(0.9)).current;
  const cardRotateAnim = useRef(new Animated.Value(0)).current;

  const textSlideAnim = useRef(new Animated.Value(20)).current;
  
  // Icon glow animation for premium feel
  const iconGlowAnim = useRef(new Animated.Value(0)).current;
  
  // Parallax effect for premium feel
  const parallaxAnim = useRef(new Animated.Value(0)).current;
  
  // Shadow animation for premium depth
  const shadowAnim = useRef(new Animated.Value(0)).current;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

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



  // Animation effects
  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Slide up animation
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // Scale animation
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();

    // Progress bar animation
    Animated.timing(progressAnim, {
      toValue: 65,
      duration: 1500,
      useNativeDriver: false,
    }).start();

    // Pulse animation for security badge
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();





    // Shimmer animation for balance
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: false,
      })
    ).start();

    // Premium card entrance animations
    Animated.parallel([
      Animated.spring(cardScaleAnim, {
        toValue: 1,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(cardRotateAnim, {
        toValue: 1,
        tension: 60,
        friction: 10,
        useNativeDriver: true,
      }),
    ]).start();



    // Text slide animation
    Animated.spring(textSlideAnim, {
      toValue: 0,
      tension: 70,
      friction: 8,
      useNativeDriver: true,
    }).start();

    // Icon glow animation
    Animated.loop(
      Animated.timing(iconGlowAnim, {
        toValue: 1,
        duration: 4000,
        useNativeDriver: false,
      })
    ).start();

    // Parallax effect
    Animated.loop(
      Animated.timing(parallaxAnim, {
        toValue: 1,
        duration: 8000,
        useNativeDriver: true,
      })
    ).start();

    // Shadow animation
    Animated.loop(
      Animated.timing(shadowAnim, {
        toValue: 1,
        duration: 6000,
        useNativeDriver: false,
      })
    ).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Greeting Header with Enhanced Branding */}
                 <Animated.View
           style={[
             styles.animatedContainer,
             {
               opacity: fadeAnim,
               transform: [
                 { translateY: slideAnim },
                 { 
                   scale: cardScaleAnim.interpolate({
                     inputRange: [0, 1],
                     outputRange: [0.9, 1],
                   })
                 },
                 { 
                   rotate: cardRotateAnim.interpolate({
                     inputRange: [0, 1],
                     outputRange: ['-2deg', '0deg'],
                   })
                 }
               ],
             },
           ]}
         >
           <Card style={styles.greetingCard}>
          {/* Family Bank Logo */}
                                             <View style={styles.bankLogo}>
              <Text style={styles.logoIcon}>🏦</Text>
              <Text style={styles.logoText}>Family Bank</Text>
            </View>
          
                     <Animated.Text 
             style={[
               styles.greetingText,
               {
                 transform: [{ translateX: textSlideAnim }],
               },
             ]}
           >
             {getGreeting()}, {userData.name}!
           </Animated.Text>
           <Animated.Text 
             style={[
               styles.welcomeText,
               {
                 transform: [{ translateX: textSlideAnim }],
               },
             ]}
           >
             Your trusted financial partner
           </Animated.Text>
        </Card>

        </Animated.View>

        {/* Header with Balance - Enhanced with Depth */}
                 <Animated.View
           style={[
             styles.animatedContainer,
             {
               opacity: fadeAnim,
               transform: [
                 { translateY: slideAnim },
                 { 
                   scale: cardScaleAnim.interpolate({
                     inputRange: [0, 1],
                     outputRange: [0.95, 1],
                   })
                 }
               ],
             },
           ]}
         >
           <Animated.View
             style={[
               styles.balanceCard,
               {
                 shadowOpacity: shadowAnim.interpolate({
                   inputRange: [0, 0.5, 1],
                   outputRange: [0.25, 0.35, 0.25],
                 }),
                 shadowRadius: shadowAnim.interpolate({
                   inputRange: [0, 0.5, 1],
                   outputRange: [16, 20, 16],
                 }),
               },
             ]}
           >
          {/* Enhanced Security Badge with Glow */}
                     <Animated.View 
             style={[
               styles.securityBadge,
               {
                 transform: [
                   { scale: pulseAnim },
                   { 
                     translateX: parallaxAnim.interpolate({
                       inputRange: [0, 1],
                       outputRange: [0, 3],
                     })
                   }
                 ],
               },
             ]}
           >
            <View style={styles.securityGlow} />
            <Text style={styles.securityIcon}>🛡️</Text>
            <Text style={styles.securityText}>Secured by Family Bank</Text>
            <Text style={styles.securitySubtext}>256-bit encryption</Text>
          </Animated.View>
          
          <View style={styles.balanceHeader}>
            <View style={styles.balanceTitleRow}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <TouchableOpacity
                style={styles.visibilityToggle}
                onPress={() => setIsBalanceVisible(!isBalanceVisible)}
              >
                <Text style={styles.visibilityIcon}>
                  {isBalanceVisible ? '🔒' : '👁️'}
                </Text>
              </TouchableOpacity>
            </View>
                         <Animated.Text 
               style={[
                 styles.balanceAmount,
                 {
                   opacity: shimmerAnim.interpolate({
                     inputRange: [0, 0.5, 1],
                     outputRange: [1, 0.8, 1],
                   }),
                 },
               ]}
             >
               {isBalanceVisible ? formatCurrency(userData.balance) : '••••••••'}
             </Animated.Text>
          </View>
          
          {/* Account Information */}
          <View style={styles.accountInfo}>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Account Number:</Text>
              <View style={styles.accountValueRow}>
                <Text style={styles.accountValue}>
                  {isAccountNumberVisible ? userData.bankAccountNumber : '••••••••••'}
                </Text>
                <TouchableOpacity
                  style={styles.visibilityToggle}
                  onPress={() => setIsAccountNumberVisible(!isAccountNumberVisible)}
                >
                                  <Text style={styles.visibilityIcon}>
                  {isAccountNumberVisible ? '🔒' : '👁️'}
                </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Account Type:</Text>
              <Text style={styles.accountValue}>{userData.accountType}</Text>
            </View>
          </View>
          
          {/* Financial Insights */}
          <View style={styles.financialInsights}>
            <View style={styles.insightItem}>
              <Text style={styles.insightLabel}>Monthly Spending</Text>
              <View style={styles.progressBar}>
                <Animated.View 
                  style={[
                    styles.progressFill, 
                    { 
                      width: progressAnim.interpolate({
                        inputRange: [0, 65],
                        outputRange: ['0%', '65%'],
                      })
                    }
                  ]} 
                />
              </View>
              <Text style={styles.insightValue}>KES 16,500 / KES 25,000</Text>
            </View>
            <View style={styles.insightItem}>
              <Text style={styles.insightLabel}>Savings Goal</Text>
              <Text style={styles.insightValue}>On Track 🎯</Text>
            </View>
          </View>
          
          <View style={styles.userInfo}>
            <Image source={{ uri: userData.avatar }} style={styles.avatar} />
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{userData.name}</Text>
              <Text style={styles.userPhone}>{userData.phone}</Text>
            </View>
                       </View>
           </Animated.View>
         </Animated.View>

        {/* Quick Actions - Enhanced with Branding */}
        <Animated.View
          style={[
            styles.animatedContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.familyBankBadge}>
              <Text style={styles.familyBankText}>Family Bank</Text>
            </View>
          </View>
                                           <View style={styles.quickActionsGrid}>
              {quickActions.map((action, index) => (
                <TouchableOpacity 
                  key={action.id}
                  style={styles.quickActionItem}
                  activeOpacity={0.8}
                  onPress={() => {
                    switch (action.title) {
                      case 'My Account':
                        navigation.navigate('MyAccount');
                        break;
                      case 'Loans':
                        navigation.navigate('Loans');
                        break;
                      case 'Goals':
                        navigation.navigate('Goals');
                        break;
                      case 'Manage Cards':
                        navigation.navigate('ManageCards');
                        break;
                      case 'Insurance':
                        navigation.navigate('Insurance');
                        break;
                      case 'Settings':
                        navigation.navigate('Settings');
                        break;
                      default:
                        break;
                    }
                  }}
                >
                  <View style={styles.quickActionIcon}>
                    <Text style={styles.quickActionEmoji}>{action.icon}</Text>
                  </View>
                  <Text style={styles.quickActionTitle}>{action.title}</Text>
                  <View style={styles.actionIndicator} />
                </TouchableOpacity>
              ))}
            </View>
        </View>
        </Animated.View>

                 {/* Recent Transactions */}
         <Animated.View
           style={[
             styles.animatedContainer,
             {
               opacity: fadeAnim,
               transform: [
                 { translateY: slideAnim },
                 { 
                   scale: cardScaleAnim.interpolate({
                     inputRange: [0, 1],
                     outputRange: [0.97, 1],
                   })
                 }
               ],
             },
           ]}
         >
           <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          {transactions.slice(0, 3).map((transaction) => (
            <Card key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionRow}>
                <View style={styles.transactionIcon}>
                  <Text style={styles.transactionEmoji}>
                    {getTransactionIcon(transaction.type)}
                  </Text>
                </View>
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionTitle}>{transaction.recipient}</Text>
                  <Text style={styles.transactionDescription}>
                    {transaction.description}
                  </Text>
                  <Text style={styles.transactionDate}>
                    {formatDate(transaction.date)}
                  </Text>
                </View>
                <View style={styles.transactionAmount}>
                  <Text
                    style={[
                      styles.amountText,
                      transaction.type === 'sent' || transaction.type === 'payment'
                        ? styles.negativeAmount
                        : styles.positiveAmount,
                    ]}
                  >
                    {transaction.type === 'sent' || transaction.type === 'payment' ? '-' : '+'}
                    {formatCurrency(transaction.amount)}
                  </Text>
                  <Text style={styles.transactionStatus}>{transaction.status}</Text>
                </View>
              </View>
            </Card>
                     ))}
         </View>
        </Animated.View>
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
  balanceCard: {
    margin: 16,
    backgroundColor: '#0052CC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  balanceHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceLabel: {
    color: '#E6F0FF',
    fontSize: 14,
    marginBottom: 4,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  userPhone: {
    color: '#E6F0FF',
    fontSize: 14,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  seeAllText: {
    color: '#0052CC',
    fontSize: 14,
    fontWeight: '500',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionItem: {
    width: '48%',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E6F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionEmoji: {
    fontSize: 24,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  transactionCard: {
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(0, 82, 204, 0.1)',
    backgroundColor: '#FFFFFF',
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
  positiveAmount: {
    color: '#00A86B',
  },
  negativeAmount: {
    color: '#FF3B30',
  },
  transactionStatus: {
    fontSize: 12,
    color: '#7A7A7A',
    textTransform: 'capitalize',
  },
  // New styles for enhanced features
  greetingCard: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 20,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  welcomeText: {
    fontSize: 16,
    color: '#7A7A7A',
  },
  balanceTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 4,
  },
  visibilityToggle: {
    padding: 4,
  },
  visibilityIcon: {
    fontSize: 16,
  },
  accountInfo: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  accountLabel: {
    color: '#E6F0FF',
    fontSize: 14,
    fontWeight: '500',
  },
  accountValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  accountValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  // New professional banking styles
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
    alignSelf: 'center',
  },
  securityIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  securityText: {
    color: '#E6F0FF',
    fontSize: 12,
    fontWeight: '500',
  },
  financialInsights: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  insightItem: {
    marginBottom: 12,
  },
  insightLabel: {
    color: '#E6F0FF',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    marginBottom: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00A86B',
    borderRadius: 3,
  },
  insightValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  // Enhanced branding and animation styles
  bankLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#E6F0FF',
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#0052CC',
  },
  logoIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0052CC',
    letterSpacing: 0.5,
  },
  brandTagline: {
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: 'rgba(0, 82, 204, 0.1)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(0, 82, 204, 0.3)',
  },
  taglineText: {
    fontSize: 12,
    color: '#0052CC',
    fontWeight: '500',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  securityGlow: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    backgroundColor: 'rgba(0, 82, 204, 0.3)',
    borderRadius: 22,
    zIndex: -1,
  },
  securitySubtext: {
    color: '#E6F0FF',
    fontSize: 10,
    fontWeight: '400',
    marginTop: 2,
    opacity: 0.8,
  },
  familyBankBadge: {
    backgroundColor: '#0052CC',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#003D99',
  },
  familyBankText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  actionIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00A86B',
    opacity: 0.8,
  },
   // Animation container style
   animatedContainer: {
     width: '100%',
   },

});

export default HomeScreen;
