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

interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  type: 'saving' | 'spending';
  category: string;
}

const GoalsScreen: React.FC = () => {
  const [activeForm, setActiveForm] = useState<'none' | 'add' | 'edit'>('none');
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    targetAmount: '',
    deadline: '',
    type: 'saving' as 'saving' | 'spending',
    category: '',
  });

  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Emergency Fund',
      targetAmount: 100000,
      currentAmount: 75000,
      deadline: '2025-06-30',
      type: 'saving',
      category: 'Emergency',
    },
    {
      id: '2',
      title: 'Vacation Fund',
      targetAmount: 50000,
      currentAmount: 30000,
      deadline: '2025-03-15',
      type: 'saving',
      category: 'Travel',
    },
    {
      id: '3',
      title: 'Monthly Spending Limit',
      targetAmount: 25000,
      currentAmount: 16500,
      deadline: '2025-01-31',
      type: 'spending',
      category: 'Monthly',
    },
  ]);

  const handleAddGoal = () => {
    if (!formData.title || !formData.targetAmount || !formData.deadline) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const newGoal: Goal = {
      id: Date.now().toString(),
      title: formData.title,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: 0,
      deadline: formData.deadline,
      type: formData.type,
      category: formData.category,
    };

    setGoals([...goals, newGoal]);
    setActiveForm('none');
    setFormData({ title: '', targetAmount: '', deadline: '', type: 'saving', category: '' });
    Alert.alert('Success', 'Goal added successfully!');
  };

  const handleUpdateProgress = (goalId: string, amount: number) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, currentAmount: Math.min(goal.currentAmount + amount, goal.targetAmount) }
        : goal
    ));
  };

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const renderAddGoalForm = () => (
    <Card style={styles.formCard}>
      <Text style={styles.formTitle}>Add New Goal</Text>
      <TextInput
        style={styles.input}
        placeholder="Goal Title"
        value={formData.title}
        onChangeText={(text) => setFormData({ ...formData, title: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Target Amount (KES)"
        value={formData.targetAmount}
        onChangeText={(text) => setFormData({ ...formData, targetAmount: text })}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Deadline (YYYY-MM-DD)"
        value={formData.deadline}
        onChangeText={(text) => setFormData({ ...formData, deadline: text })}
      />
      <TextInput
        style={styles.input}
        placeholder="Category"
        value={formData.category}
        onChangeText={(text) => setFormData({ ...formData, category: text })}
      />
      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            formData.type === 'saving' && styles.typeButtonActive
          ]}
          onPress={() => setFormData({ ...formData, type: 'saving' })}
        >
          <Text style={[
            styles.typeButtonText,
            formData.type === 'saving' && styles.typeButtonTextActive
          ]}>Saving Goal</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            formData.type === 'spending' && styles.typeButtonActive
          ]}
          onPress={() => setFormData({ ...formData, type: 'spending' })}
        >
          <Text style={[
            styles.typeButtonText,
            formData.type === 'spending' && styles.typeButtonTextActive
          ]}>Spending Limit</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.formButtons}>
        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleAddGoal}
        >
          <Text style={styles.submitButtonText}>Add Goal</Text>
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

  const renderGoalCard = (goal: Goal) => {
    const progress = getProgressPercentage(goal.currentAmount, goal.targetAmount);
    const isCompleted = goal.currentAmount >= goal.targetAmount;
    
    return (
      <Card key={goal.id} style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <View style={styles.goalInfo}>
            <Text style={styles.goalTitle}>{goal.title}</Text>
            <Text style={styles.goalCategory}>{goal.category}</Text>
          </View>
          <View style={[
            styles.goalTypeBadge,
            goal.type === 'saving' ? styles.savingBadge : styles.spendingBadge
          ]}>
            <Text style={styles.goalTypeText}>
              {goal.type === 'saving' ? '💰' : '📊'}
            </Text>
          </View>
        </View>
        
        <View style={styles.goalProgress}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { width: `${progress}%` },
                isCompleted && styles.progressCompleted
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {goal.currentAmount.toLocaleString()} / {goal.targetAmount.toLocaleString()} KES
          </Text>
        </View>
        
        <View style={styles.goalDetails}>
          <Text style={styles.goalDeadline}>Deadline: {goal.deadline}</Text>
          <Text style={styles.goalStatus}>
            {isCompleted ? '🎉 Goal Achieved!' : `${progress.toFixed(1)}% Complete`}
          </Text>
        </View>
        
        {!isCompleted && (
          <View style={styles.goalActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                Alert.prompt(
                  'Update Progress',
                  `Enter amount to add to ${goal.title}:`,
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { 
                      text: 'Update', 
                      onPress: (amount) => {
                        if (amount) {
                          handleUpdateProgress(goal.id, parseFloat(amount));
                        }
                      }
                    }
                  ],
                  'plain-text'
                );
              }}
            >
              <Text style={styles.actionButtonText}>Update Progress</Text>
            </TouchableOpacity>
          </View>
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Financial Goals</Text>
          <Text style={styles.headerSubtitle}>Track your savings and spending</Text>
        </View>

        {activeForm === 'none' ? (
          <>
            <View style={styles.summarySection}>
              <Card style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>Goals Overview</Text>
                <View style={styles.summaryStats}>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryNumber}>{goals.length}</Text>
                    <Text style={styles.summaryLabel}>Total Goals</Text>
                  </View>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryNumber}>
                      {goals.filter(g => g.currentAmount >= g.targetAmount).length}
                    </Text>
                    <Text style={styles.summaryLabel}>Completed</Text>
                  </View>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryNumber}>
                      {goals.filter(g => g.type === 'saving').reduce((sum, g) => sum + g.currentAmount, 0).toLocaleString()}
                    </Text>
                    <Text style={styles.summaryLabel}>Total Saved (KES)</Text>
                  </View>
                </View>
              </Card>
            </View>

            <View style={styles.actionsSection}>
              <TouchableOpacity 
                style={styles.addGoalButton}
                onPress={() => setActiveForm('add')}
              >
                <Text style={styles.addGoalButtonIcon}>➕</Text>
                <Text style={styles.addGoalButtonText}>Add New Goal</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.goalsSection}>
              <Text style={styles.sectionTitle}>Your Goals</Text>
              {goals.map(renderGoalCard)}
            </View>
          </>
        ) : (
          <View style={styles.formContainer}>
            {renderAddGoalForm()}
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
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  addGoalButton: {
    backgroundColor: '#00A86B',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addGoalButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  addGoalButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  goalsSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  goalCard: {
    marginBottom: 16,
    padding: 16,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalInfo: {
    flex: 1,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  goalCategory: {
    fontSize: 14,
    color: '#7A7A7A',
  },
  goalTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  savingBadge: {
    backgroundColor: '#E6F0FF',
  },
  spendingBadge: {
    backgroundColor: '#FFF3E0',
  },
  goalTypeText: {
    fontSize: 16,
  },
  goalProgress: {
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00A86B',
    borderRadius: 4,
  },
  progressCompleted: {
    backgroundColor: '#0052CC',
  },
  progressText: {
    fontSize: 14,
    color: '#7A7A7A',
    textAlign: 'center',
  },
  goalDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalDeadline: {
    fontSize: 12,
    color: '#7A7A7A',
  },
  goalStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00A86B',
  },
  goalActions: {
    alignItems: 'center',
  },
  actionButton: {
    backgroundColor: '#0052CC',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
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
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 12,
  },
  typeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F5F7FA',
  },
  typeButtonActive: {
    backgroundColor: '#0052CC',
    borderColor: '#0052CC',
  },
  typeButtonText: {
    fontSize: 14,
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

export default GoalsScreen;
