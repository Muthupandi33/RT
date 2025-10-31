import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const WelcomeScreen = ({ navigation, route }) => {
  const { email } = route.params || {};
  const scaleAnim = new Animated.Value(0);
  const fadeAnim = new Animated.Value(0);

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleDonationRequest = () => {
    // console.log('Navigate to Donation Request');
    navigation.navigate('DonationRequest');
  };

  const handleDonationList = () => {
    // console.log('Navigate to Donation List');
    navigation.navigate('DonationList');
  };

  const handleChat = () => {
    // console.log('Navigate to Chat');
    navigation.navigate('Chat');
  };

  const FeatureButton = ({ title, subtitle, icon, onPress, gradient, delay = 0 }) => {
    const buttonScale = new Animated.Value(0);

    React.useEffect(() => {
      const timer = setTimeout(() => {
        Animated.spring(buttonScale, {
          toValue: 1,
          useNativeDriver: true,
          tension: 80,
          friction: 6,
        }).start();
      }, delay);

      return () => clearTimeout(timer);
    }, []);

    return (
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            transform: [{ scale: buttonScale }],
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.featureButton, { backgroundColor: gradient }]}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <View style={styles.buttonContent}>
            <View style={styles.iconContainer}>
              <Icon name={icon} size={32} color="#FFFFFF" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.buttonTitle}>{title}</Text>
              <Text style={styles.buttonSubtitle}>{subtitle}</Text>
            </View>
            <Icon name="arrow-forward-ios" size={20} color="#FFFFFF" />
          </View>
          <View style={styles.buttonOverlay} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with Back Button */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Icon name="arrow-back" size={24} color="#6B7280" />
            <Text style={styles.backText}>Back to Login</Text>
          </TouchableOpacity>
        </View>

        {/* Welcome Message */}
        <Animated.View
          style={[
            styles.welcomeSection,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Text style={styles.welcomeTitle}>Welcome!</Text>
          {/* {email && <Text style={styles.welcomeSubtitle}>{email}</Text>} */}
          <Text style={styles.welcomeDescription}>
            Choose from the options below to get started with your donation journey
          </Text>
        </Animated.View>

        {/* Feature Buttons */}
        <View style={styles.buttonsSection}>
          <FeatureButton
            title="Donation Request"
            subtitle="Request help from the community"
            icon="volunteer-activism"
            onPress={handleDonationRequest}
            gradient="#8e44ad"
            delay={200}
          />

          <FeatureButton
            title="Donation List"
            subtitle="Browse available donations"
            icon="list-alt"
            onPress={handleDonationList}
            gradient="#16a085"
            delay={400}
          />

          <FeatureButton
            title="Chat"
            subtitle="Connect with donors and recipients"
            icon="chat"
            onPress={handleChat}
            gradient="#e67e22"
            delay={600}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginBottom: 30,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#6B7280',
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },

  welcomeDescription: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonsSection: {
    flex: 1,
    gap: 20,
  },
  buttonContainer: {
    marginBottom: 20,
  },
  featureButton: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.3,
    // shadowRadius: 8,
    position: 'relative',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    position: 'relative',
    zIndex: 2,
  },
  buttonOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    zIndex: 1,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(175, 48, 50, 0.23)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'rgba(131, 38, 203, 0.58)',
    marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 14,
    color: 'rgba(15, 14, 42, 0.8)',
    lineHeight: 20,
  },
});

export default WelcomeScreen;