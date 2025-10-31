import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Modal,
  StatusBar,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const DonationList = () => {
  const [donations, setDonations] = useState([
    {
      id: 1,
      paymentId: "PAY-2024-001",
      donorName: "Rajesh Kumar",
      location: "Mumbai, Maharashtra",
      amount: 1000,
      purpose: "Education Support",
      recipientOrg: "Bright Future Foundation",
      date: "2024-01-15"
    },
    {
      id: 2,
      paymentId: "PAY-2024-002",
      donorName: "Priya Sharma",
      location: "Delhi, NCR",
      amount: 750,
      purpose: "Healthcare",
      recipientOrg: "Health for All NGO",
      date: "2024-01-20"
    },
    {
      id: 3,
      paymentId: "PAY-2024-003",
      donorName: "Amit Patel",
      location: "Bangalore, Karnataka",
      amount: 500,
      purpose: "Environment",
      recipientOrg: "Green Earth Trust",
      date: "2024-02-01"
    },
    {
      id: 4,
      paymentId: "PAY-2024-004",
      donorName: "Sunita Singh",
      location: "Chennai, Tamil Nadu",
      amount: 1250,
      purpose: "Animal Welfare",
      recipientOrg: "Pet Care Foundation",
      date: "2024-02-10"
    },
    {
      id: 5,
      paymentId: "PAY-2024-005",
      donorName: "Vikram Mehta",
      location: "Pune, Maharashtra",
      amount: 500,
      purpose: "Disaster Relief",
      recipientOrg: "Emergency Help Center",
      date: "2024-02-15"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    paymentId: '',
    donorName: '',
    location: '',
    amount: '',
    purpose: '',
    recipientOrg: '',
    date: ''
  });

  const filteredDonations = donations.filter(donation =>
    donation.donorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donation.paymentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donation.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donation.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donation.recipientOrg.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalAmount = filteredDonations.reduce((sum, donation) => sum + donation.amount, 0);
  const totalOrganizations = new Set(filteredDonations.map(d => d.recipientOrg)).size;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddDonation = () => {
    if (!formData.paymentId || !formData.donorName || !formData.location || 
        !formData.amount || !formData.purpose || !formData.recipientOrg || !formData.date) {
      return;
    }

    const newDonation = {
      ...formData,
      id: Math.max(...donations.map(d => d.id)) + 1,
      amount: parseFloat(formData.amount)
    };

    setDonations(prev => [...prev, newDonation]);
    setFormData({
      paymentId: '',
      donorName: '',
      location: '',
      amount: '',
      purpose: '',
      recipientOrg: '',
      date: ''
    });
    setShowAddModal(false);
  };

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getPurposeColor = (purpose) => {
    const colors = {
      'Education Support': '#3B82F6',
      'Healthcare': '#10B981',
      'Environment': '#059669',
      'Animal Welfare': '#8B5CF6',
      'Disaster Relief': '#EF4444',
    };
    return colors[purpose] || '#6B7280';
  };

  const DonationCard = ({ item }) => (
    <View style={styles.donationCard}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.donorName}>{item.donorName}</Text>
          <Text style={styles.paymentId}>{item.paymentId}</Text>
        </View>
        <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
      </View>
      
      <View style={styles.cardBody}>
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>📍</Text>
          <Text style={styles.infoText}>{item.location}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>🏢</Text>
          <Text style={styles.infoText}>{item.recipientOrg}</Text>
        </View>
        
        <View style={styles.cardFooter}>
          <View style={[styles.purposeTag, { backgroundColor: getPurposeColor(item.purpose) + '20' }]}>
            <Text style={[styles.purposeText, { color: getPurposeColor(item.purpose) }]}>
              {item.purpose}
            </Text>
          </View>
          <Text style={styles.dateText}>{formatDate(item.date)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Donation Management 
            System</Text>
          <Text style={styles.subtitle}>Track and manage all donations</Text>
        </View>
        
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={[styles.summaryCard, styles.donationsCard]}>
          <Text style={styles.summaryTitle}>Total Donations</Text>
          <Text style={styles.summaryValue}>{filteredDonations.length}</Text>
        </View>
        
        <View style={[styles.summaryCard, styles.amountCard]}>
          <Text style={styles.summaryTitle}>Total Amount</Text>
          <Text style={[styles.summaryValue, styles.amountValue]}>
            {formatCurrency(totalAmount)}
          </Text>
        </View>
        
        <View style={[styles.summaryCard, styles.orgsCard]}>
          <Text style={styles.summaryTitle}>Organizations</Text>
          <Text style={styles.summaryValue}>{totalOrganizations}</Text>
        </View>
      </View>

         <View style={styles.header}>
            <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Text style={styles.addButtonText}>+ Add Donation</Text>
        </TouchableOpacity>
            </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search donations..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>

      {/* Donations List */}
      <FlatList
        data={filteredDonations}
        renderItem={({ item }) => <DonationCard item={item} />}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyText}>No donations found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search criteria</Text>
          </View>
        }
      />

      {/* Add Donation Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add Donation</Text>
            <TouchableOpacity onPress={handleAddDonation}>
              <Text style={styles.saveButton}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Payment ID</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., PAY-2024-006"
                value={formData.paymentId}
                onChangeText={(text) => handleInputChange('paymentId', text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Donor Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter donor name"
                value={formData.donorName}
                onChangeText={(text) => handleInputChange('donorName', text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Location</Text>
              <TextInput
                style={styles.input}
                placeholder="City, State"
                value={formData.location}
                onChangeText={(text) => handleInputChange('location', text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Amount (₹)</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                value={formData.amount}
                onChangeText={(text) => handleInputChange('amount', text)}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Purpose</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Education Support"
                value={formData.purpose}
                onChangeText={(text) => handleInputChange('purpose', text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Recipient Organization</Text>
              <TextInput
                style={styles.input}
                placeholder="Organization name"
                value={formData.recipientOrg}
                onChangeText={(text) => handleInputChange('recipientOrg', text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Date</Text>
              <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                value={formData.date}
                onChangeText={(text) => handleInputChange('date', text)}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    elevation: 2,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  summaryCard: {
    width: (width - 48) / 3,
    padding: 12,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  donationsCard: {
    backgroundColor: '#E0F2FE',
    borderLeftWidth: 4,
    borderLeftColor: '#0EA5E9',
  },
  amountCard: {
    backgroundColor: '#D1FAE5',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  orgsCard: {
    backgroundColor: '#EDE9FE',
    borderLeftWidth: 4,
    borderLeftColor: '#8B5CF6',
  },
  summaryTitle: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '500',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  amountValue: {
    color: '#047857',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 12,
    fontSize: 18,
    color: '#9CA3AF',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  donationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  donorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  paymentId: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
  },
  cardBody: {
    paddingTop: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoIcon: {
    width: 24,
    color: '#6B7280',
    marginRight: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#4B5563',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  purposeTag: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  purposeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
    color: '#9CA3AF',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  cancelButton: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  saveButton: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '600',
  },
  modalContent: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
});

export default DonationList;