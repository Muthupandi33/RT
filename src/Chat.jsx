import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  StatusBar,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const Chat = () => {
  // Sample contacts with their chat histories
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      location: 'Mumbai, Maharashtra',
      lastMessage: 'Thank you for your generous donation! 🙏',
      lastMessageTime: '2024-01-15T10:32:00',
      unreadCount: 0,
      messages: [
        {
          id: 1,
          type: 'donation',
          donorName: 'Rajesh Kumar',
          amount: 1000,
          purpose: 'Education Support',
          organization: 'Bright Future Foundation',
          location: 'Mumbai, Maharashtra',
          paymentId: 'PAY-2024-001',
          timestamp: '2024-01-15T10:30:00',
          isRead: true,
        },
        {
          id: 2,
          type: 'message',
          sender: 'admin',
          text: 'Thank you for your generous donation! 🙏',
          timestamp: '2024-01-15T10:32:00',
          isRead: true,
        },
      ]
    },
    {
      id: 2,
      name: 'Priya Sharma',
      phone: '+91 87654 32109',
      location: 'Delhi, NCR',
      lastMessage: 'Receipt has been sent to your email 📧',
      lastMessageTime: '2024-01-20T14:17:00',
      unreadCount: 0,
      messages: [
        {
          id: 3,
          type: 'donation',
          donorName: 'Priya Sharma',
          amount: 750,
          purpose: 'Healthcare',
          organization: 'Health for All NGO',
          location: 'Delhi, NCR',
          paymentId: 'PAY-2024-002',
          timestamp: '2024-01-20T14:15:00',
          isRead: true,
        },
        {
          id: 4,
          type: 'message',
          sender: 'user',
          text: 'Receipt has been sent to your email 📧',
          timestamp: '2024-01-20T14:17:00',
          isRead: true,
        },
      ]
    },
    {
      id: 3,
      name: 'Amit Patel',
      phone: '+91 76543 21098',
      location: 'Bangalore, Karnataka',
      lastMessage: 'Your donation will help plant 50+ trees 🌱',
      lastMessageTime: '2024-02-01T09:47:00',
      unreadCount: 0,
      messages: [
        {
          id: 5,
          type: 'donation',
          donorName: 'Amit Patel',
          amount: 500,
          purpose: 'Environment',
          organization: 'Green Earth Trust',
          location: 'Bangalore, Karnataka',
          paymentId: 'PAY-2024-003',
          timestamp: '2024-02-01T09:45:00',
          isRead: true,
        },
        {
          id: 6,
          type: 'message',
          sender: 'admin',
          text: 'Your donation will help plant 50+ trees 🌱',
          timestamp: '2024-02-01T09:47:00',
          isRead: true,
        },
      ]
    },
    {
      id: 4,
      name: 'Sunita Singh',
      phone: '+91 65432 10987',
      location: 'Chennai, Tamil Nadu',
      lastMessage: 'This will help feed 100+ stray animals 🐕🐈',
      lastMessageTime: '2024-02-10T16:22:00',
      unreadCount: 0,
      messages: [
        {
          id: 7,
          type: 'donation',
          donorName: 'Sunita Singh',
          amount: 1250,
          purpose: 'Animal Welfare',
          organization: 'Pet Care Foundation',
          location: 'Chennai, Tamil Nadu',
          paymentId: 'PAY-2024-004',
          timestamp: '2024-02-10T16:20:00',
          isRead: true,
        },
        {
          id: 8,
          type: 'message',
          sender: 'user',
          text: 'This will help feed 100+ stray animals 🐕🐈',
          timestamp: '2024-02-10T16:22:00',
          isRead: true,
        },
      ]
    },
    {
      id: 5,
      name: 'Vikram Mehta',
      phone: '+91 54321 09876',
      location: 'Pune, Maharashtra',
      lastMessage: 'Emergency relief fund activated',
      lastMessageTime: '2024-02-15T11:12:00',
      unreadCount: 2,
      messages: [
        {
          id: 9,
          type: 'donation',
          donorName: 'Vikram Mehta',
          amount: 500,
          purpose: 'Disaster Relief',
          organization: 'Emergency Help Center',
          location: 'Pune, Maharashtra',
          paymentId: 'PAY-2024-005',
          timestamp: '2024-02-15T11:10:00',
          isRead: false,
        },
        {
          id: 10,
          type: 'message',
          sender: 'admin',
          text: 'Emergency relief fund activated',
          timestamp: '2024-02-15T11:12:00',
          isRead: false,
        },
      ]
    },
  ]);

  const [selectedContact, setSelectedContact] = useState(null);
  const [inputText, setInputText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewContactModal, setShowNewContactModal] = useState(false);
  const [newContactForm, setNewContactForm] = useState({
    name: '',
    phone: '',
    location: ''
  });
  const flatListRef = useRef(null);

  useEffect(() => {
    if (flatListRef.current && selectedContact) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [selectedContact?.messages]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }
  };

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getPurposeEmoji = (purpose) => {
    const emojis = {
      'Education Support': '📚',
      'Healthcare': '🏥',
      'Environment': '🌱',
      'Animal Welfare': '🐕',
      'Disaster Relief': '🆘',
    };
    return emojis[purpose] || '💝';
  };

  const getContactInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm) ||
    contact.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sendMessage = () => {
    if (inputText.trim() && selectedContact) {
      const newMessage = {
        id: Date.now(),
        type: 'message',
        sender: 'user',
        text: inputText.trim(),
        timestamp: new Date().toISOString(),
        isRead: false,
      };

      setContacts(prevContacts =>
        prevContacts.map(contact =>
          contact.id === selectedContact.id
            ? {
                ...contact,
                messages: [...contact.messages, newMessage],
                lastMessage: inputText.trim(),
                lastMessageTime: new Date().toISOString(),
              }
            : contact
        )
      );

      setSelectedContact(prev => ({
        ...prev,
        messages: [...prev.messages, newMessage],
        lastMessage: inputText.trim(),
        lastMessageTime: new Date().toISOString(),
      }));

      setInputText('');
    }
  };

  const addNewContact = () => {
    if (!newContactForm.name || !newContactForm.phone) {
      return;
    }

    const newContact = {
      id: contacts.length + 1,
      name: newContactForm.name,
      phone: newContactForm.phone,
      location: newContactForm.location || 'Unknown',
      lastMessage: 'New contact added',
      lastMessageTime: new Date().toISOString(),
      unreadCount: 0,
      messages: []
    };

    setContacts([...contacts, newContact]);
    setNewContactForm({ name: '', phone: '', location: '' });
    setShowNewContactModal(false);
  };

  const ContactItem = ({ contact }) => (
    <TouchableOpacity
      style={styles.contactItem}
      onPress={() => setSelectedContact(contact)}
    >
      <View style={styles.contactAvatar}>
        <Text style={styles.contactInitials}>{getContactInitials(contact.name)}</Text>
      </View>
      <View style={styles.contactInfo}>
        <View style={styles.contactHeader}>
          <Text style={styles.contactName}>{contact.name}</Text>
          <Text style={styles.contactTime}>{formatTime(contact.lastMessageTime)}</Text>
        </View>
        <View style={styles.contactDetails}>
          <Text style={styles.contactPhone}>{contact.phone}</Text>
          {contact.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{contact.unreadCount}</Text>
            </View>
          )}
        </View>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {contact.lastMessage}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const DonationMessage = ({ item }) => (
    <View style={styles.donationMessageContainer}>
      <View style={styles.donationCard}>
        <View style={styles.donationHeader}>
          <View style={styles.donationIcon}>
            <Text style={styles.donationEmoji}>{getPurposeEmoji(item.purpose)}</Text>
          </View>
          <View style={styles.donationInfo}>
            <Text style={styles.donationTitle}>New Donation Received</Text>
            <Text style={styles.donationAmount}>{formatCurrency(item.amount)}</Text>
          </View>
        </View>
        
        <View style={styles.donationDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Donor:</Text>
            <Text style={styles.detailValue}>{item.donorName}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Purpose:</Text>
            <Text style={styles.detailValue}>{item.purpose}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Organization:</Text>
            <Text style={styles.detailValue}>{item.organization}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Payment ID:</Text>
            <Text style={styles.paymentId}>{item.paymentId}</Text>
          </View>
        </View>
        
        <View style={styles.messageFooter}>
          <Text style={styles.messageTime}>{formatTime(item.timestamp)}</Text>
          <Text style={styles.messageStatus}>
            {item.isRead ? '✓✓' : '✓'}
          </Text>
        </View>
      </View>
    </View>
  );

  const TextMessage = ({ item }) => (
    <View style={[
      styles.textMessageContainer,
      item.sender === 'user' ? styles.userMessage : styles.adminMessage
    ]}>
      <View style={[
        styles.textBubble,
        item.sender === 'user' ? styles.userBubble : styles.adminBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.sender === 'user' ? styles.userText : styles.adminText
        ]}>
          {item.text}
        </Text>
        <View style={styles.messageFooter}>
          <Text style={[
            styles.messageTime,
            item.sender === 'user' ? styles.userTime : styles.adminTime
          ]}>
            {formatTime(item.timestamp)}
          </Text>
          {item.sender === 'user' && (
            <Text style={styles.messageStatus}>
              {item.isRead ? '✓✓' : '✓'}
            </Text>
          )}
        </View>
      </View>
    </View>
  );

  const DateSeparator = ({ date }) => (
    <View style={styles.dateSeparator}>
      <Text style={styles.dateText}>{date}</Text>
    </View>
  );

  const renderMessage = ({ item, index }) => {
    if (!selectedContact) return null;
    
    const messages = selectedContact.messages;
    const prevMessage = index > 0 ? messages[index - 1] : null;
    const currentDate = formatDate(item.timestamp);
    const prevDate = prevMessage ? formatDate(prevMessage.timestamp) : null;
    const showDateSeparator = currentDate !== prevDate;

    return (
      <View>
        {showDateSeparator && <DateSeparator date={currentDate} />}
        {item.type === 'donation' ? (
          <DonationMessage item={item} />
        ) : (
          <TextMessage item={item} />
        )}
      </View>
    );
  };

  if (!selectedContact) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#075E54" />
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Donation Chats</Text>
          <TouchableOpacity 
            style={styles.addContactButton}
            onPress={() => setShowNewContactModal(true)}
          >
            <Text style={styles.addContactText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search contacts..."
              value={searchTerm}
              onChangeText={setSearchTerm}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Contacts List */}
        <FlatList
          data={filteredContacts}
          renderItem={({ item }) => <ContactItem contact={item} />}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contactsList}
        />

        {/* Add Contact Modal */}
        <Modal
          visible={showNewContactModal}
          animationType="slide"
          presentationStyle="pageSheet"
        >
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowNewContactModal(false)}>
                <Text style={styles.cancelButton}>Cancel</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Add Contact</Text>
              <TouchableOpacity onPress={addNewContact}>
                <Text style={styles.saveButton}>Save</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter contact name"
                  value={newContactForm.name}
                  onChangeText={(text) => setNewContactForm(prev => ({ ...prev, name: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="+91 XXXXX XXXXX"
                  value={newContactForm.phone}
                  onChangeText={(text) => setNewContactForm(prev => ({ ...prev, phone: text }))}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Location</Text>
                <TextInput
                  style={styles.input}
                  placeholder="City, State"
                  value={newContactForm.location}
                  onChangeText={(text) => setNewContactForm(prev => ({ ...prev, location: text }))}
                />
              </View>
            </View>
          </SafeAreaView>
        </Modal>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#075E54" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => setSelectedContact(null)}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{selectedContact.name}</Text>
          <Text style={styles.headerSubtitle}>{selectedContact.phone} • {selectedContact.location}</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonText}>📞</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonText}>⋮</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <View style={styles.messagesContainer}>
        <FlatList
          ref={flatListRef}
          data={selectedContact.messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesList}
        />
      </View>

      {/* Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Type a message..."
              placeholderTextColor="#8E8E93"
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={1000}
            />
            <TouchableOpacity style={styles.emojiButton}>
              <Text style={styles.emojiIcon}>😊</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity 
            style={[styles.sendButton, inputText.trim() && styles.sendButtonActive]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Text style={styles.sendIcon}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E5DDD5',
  },
  header: {
    backgroundColor: '#075E54',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  backArrow: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#B3E5FC',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    padding: 8,
    marginLeft: 8,
  },
  headerButtonText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  addContactButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#128C7E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addContactText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  searchContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
  },
  contactsList: {
    paddingVertical: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  contactAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#128C7E',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactInitials: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  contactInfo: {
    flex: 1,
  },
  contactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  contactTime: {
    fontSize: 12,
    color: '#999999',
  },
  contactDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: '#666666',
  },
  unreadBadge: {
    backgroundColor: '#25D366',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadCount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  lastMessage: {
    fontSize: 14,
    color: '#999999',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 8,
  },
  messagesList: {
    paddingVertical: 16,
  },
  dateSeparator: {
    alignItems: 'center',
    marginVertical: 16,
  },
  dateText: {
    backgroundColor: '#DCF8C6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
  },
  donationMessageContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
  donationCard: {
    backgroundColor: '#FFF9C4',
    borderRadius: 12,
    padding: 16,
    maxWidth: width * 0.85,
    borderWidth: 1,
    borderColor: '#F57F17',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  donationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  donationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  donationEmoji: {
    fontSize: 20,
  },
  donationInfo: {
    flex: 1,
  },
  donationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 4,
  },
  donationAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  donationDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 8,
  },
  paymentId: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 8,
  },
  textMessageContainer: {
    marginVertical: 2,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  adminMessage: {
    alignItems: 'flex-start',
  },
  textBubble: {
    maxWidth: width * 0.75,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  userBubble: {
    backgroundColor: '#DCF8C6',
    borderBottomRightRadius: 4,
  },
  adminBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  userText: {
    color: '#333333',
  },
  adminText: {
    color: '#333333',
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  messageTime: {
    fontSize: 12,
    marginRight: 4,
  },
  userTime: {
    color: '#666666',
  },
  adminTime: {
    color: '#999999',
  },
  messageStatus: {
    fontSize: 12,
    color: '#4CAF50',
  },
  inputContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    maxHeight: 100,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    maxHeight: 80,
    textAlignVertical: 'center',
  },
  emojiButton: {
    padding: 4,
    marginLeft: 8,
  },
  emojiIcon: {
    fontSize: 20,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#128C7E',
  },
  sendIcon: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  cancelButton: {
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  saveButton: {
    fontSize: 16,
    color: '#128C7E',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333333',
    backgroundColor: '#FFFFFF',
  },
});

export default Chat;