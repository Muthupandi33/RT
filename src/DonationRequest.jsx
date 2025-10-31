import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Linking,
  Modal
} from 'react-native';

const DonationRequest = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Dropdown options for recipients
  const recipientOptions = [
    { id: 1, name: 'Rudhran Trust', upiId: 'rudhrantrust@paytm' },
    { id: 2, name: 'Rudhran Trust - Education', upiId: 'education.rudhrantrust@paytm' },
    { id: 3, name: 'Rudhran Trust - Healthcare', upiId: 'healthcare.rudhrantrust@paytm' },
    { id: 4, name: 'Rudhran Trust - Emergency Relief', upiId: 'relief.rudhrantrust@paytm' }
  ];

  const validateInputs = () => {
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter a phone number');
      return false;
    }
    if (!amount.trim() || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return false;
    }
    if (phoneNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return false;
    }
    if (!selectedRecipient) {
      Alert.alert('Error', 'Please select a recipient');
      return false;
    }
    return true;
  };

  const formatPhoneNumber = (number) => {
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return number;
  };

  const formatCurrency = (value) => {
    if (!value) return '';
    const num = parseFloat(value);
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(num);
  };

  // Updated UPI app functions
  const openUPIApp = async (recipient, packageName) => {
    const upiUrl = `upi://pay?pa=${recipient.upiId}&pn=${encodeURIComponent(recipient.name)}&am=${amount}&cu=INR&tn=${encodeURIComponent(message || 'Donation to ' + recipient.name)}`;
    
    let finalUrl = upiUrl;
    if (Platform.OS === 'android') {
      finalUrl = `intent://${upiUrl.replace('upi://', '')}#Intent;scheme=upi;package=${packageName};end`;
    }
    try {
      const supported = await Linking.canOpenURL(finalUrl);
      if (supported) {
        await Linking.openURL(finalUrl);
      } else {
        Alert.alert('App Not Found', 'The selected payment app is not installed on your device.');
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to open the selected payment app.');
      console.error('UPI Intent Error:', error);
    }
  };

  const openGooglePay = (recipient) => openUPIApp(recipient, 'com.google.android.apps.nbu.paisa.user');
  const openPhonePe = (recipient) => openUPIApp(recipient, 'com.phonepe.app');
  const openPaytm = (recipient) => openUPIApp(recipient, 'net.one97.paytm');

  const handlePhoneChange = (text) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length <= 10) {
      setPhoneNumber(cleaned);
    }
  };

  const handleAmountChange = (text) => {
    const cleaned = text.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    if (parts.length <= 2 && (parts[1] === undefined || parts[1].length <= 2)) {
      setAmount(cleaned);
    }
  };

  const selectRecipient = (recipient) => {
    setSelectedRecipient(recipient.name);
    setShowDropdown(false);
  };

  const handleSendRequest = () => {
    if (!validateInputs()) return;
    
    const selectedRecipientData = recipientOptions.find(r => r.name === selectedRecipient);
    
    Alert.alert(
      'Choose Payment App',
      'Select your preferred UPI payment app:',
      [
        { text: 'Google Pay', onPress: () => openGooglePay(selectedRecipientData) },
        { text: 'PhonePe', onPress: () => openPhonePe(selectedRecipientData) },
        { text: 'Paytm', onPress: () => openPaytm(selectedRecipientData) },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      
      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>🙏 Donation Request</Text>
            <Text style={styles.subtitle}>Send a donation request to support Rudhran Trust</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Phone Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>📱 Donor Phone Number *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter 10-digit phone number"
                value={phoneNumber}
                onChangeText={handlePhoneChange}
                keyboardType="phone-pad"
                maxLength={10}
                placeholderTextColor="#9CA3AF"
              />
              {phoneNumber.length > 0 && (
                <Text style={styles.formattedText}>
                  Formatted: {formatPhoneNumber(phoneNumber)}
                </Text>
              )}
            </View>

            {/* Amount */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>🪙 Amount (INR) *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter amount in rupees (e.g., 1000)"
                value={amount}
                onChangeText={handleAmountChange}
                keyboardType="decimal-pad"
                placeholderTextColor="#9CA3AF"
              />
              {amount && (
                <Text style={styles.formattedText}>
                  Amount: {formatCurrency(amount)}
                </Text>
              )}
            </View>

            {/* Recipient Dropdown */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>🏛️ Recipient Organization *</Text>
              <TouchableOpacity
                style={styles.dropdownButton}
                onPress={() => setShowDropdown(true)}
              >
                <Text style={[styles.dropdownText, !selectedRecipient && styles.placeholderText]}>
                  {selectedRecipient || 'Select Rudhran Trust Division'}
                </Text>
                <Text style={styles.dropdownArrow}>▼</Text>
              </TouchableOpacity>
            </View>

            {/* Message */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>💬 Purpose/Message</Text>
              <TextInput
                style={[styles.input, styles.messageInput]}
                placeholder="Add purpose of donation (optional)"
                value={message}
                onChangeText={setMessage}
                multiline={true}
                numberOfLines={3}
                placeholderTextColor="#9CA3AF"
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Send Button */}
          <TouchableOpacity
            style={[styles.sendButton, (!phoneNumber || !amount || !selectedRecipient) && styles.disabledButton]}
            onPress={handleSendRequest}
            disabled={!phoneNumber || !amount || !selectedRecipient}
          >
            <Text style={styles.sendButtonText}>
              💰 Pay Now via UPI
            </Text>
          </TouchableOpacity>

          {/* Info Card */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>ℹ️ How it works</Text>
            <Text style={styles.infoText}>
              • Enter donor's phone number and donation amount{'\n'}
              • Select the appropriate Rudhran Trust division{'\n'}
              • Choose your preferred UPI payment app{'\n'}
              • Complete the secure payment process{'\n'}
              • Donation receipt will be sent automatically
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Dropdown Modal */}
      <Modal
        visible={showDropdown}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDropdown(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowDropdown(false)}
        >
          <View style={styles.dropdownModal}>
            <Text style={styles.modalTitle}>Select Recipient</Text>
            {recipientOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.dropdownOption}
                onPress={() => selectRecipient(option)}
              >
                <Text style={styles.optionText}>{option.name}</Text>
                <Text style={styles.optionSubtext}>UPI: {option.upiId}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  form: {
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1f2937',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  messageInput: {
    height: 80,
    paddingTop: 14,
  },
  dropdownButton: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  dropdownText: {
    fontSize: 16,
    color: '#1f2937',
    flex: 1,
  },
  placeholderText: {
    color: '#9CA3AF',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#6b7280',
  },
  formattedText: {
    fontSize: 14,
    color: '#059669',
    marginTop: 4,
    fontWeight: '500',
  },
  sendButton: {
    backgroundColor: '#f97316',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#f97316',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  disabledButton: {
    backgroundColor: '#9ca3af',
    shadowOpacity: 0.1,
  },
  sendButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#f97316',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownModal: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    margin: 20,
    maxHeight: '70%',
    minWidth: '80%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    textAlign: 'center',
  },
  dropdownOption: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  optionText: {
    fontSize: 16,
    color: '#1f2937',
    fontWeight: '500',
  },
  optionSubtext: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
});

export default DonationRequest;