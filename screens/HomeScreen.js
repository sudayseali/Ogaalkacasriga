import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  Animated,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const slideAnim = useState(new Animated.Value(height))[0];

  useEffect(() => {
    // Check if cookies were previously accepted
    // You would use AsyncStorage here
    const checkCookies = async () => {
      // const accepted = await AsyncStorage.getItem('cookiesAccepted');
      // setCookieAccepted(accepted === 'true');
      // if (!accepted) {
      //   Animated.spring(slideAnim, {
      //     toValue: 0,
      //     useNativeDriver: true,
      //   }).start();
      // }
    };
    checkCookies();
  }, []);

  const acceptCookies = async () => {
    // await AsyncStorage.setItem('cookiesAccepted', 'true');
    Animated.spring(slideAnim, {
      toValue: height,
      useNativeDriver: true,
    }).start(() => {
      setCookieAccepted(true);
    });
  };

  const features = [
    {
      icon: 'palette',
      title: 'Custom Design',
      description: 'Break away from black & white. Use gradients, custom eyes, and your brand logo.',
      color: '#4f46e5'
    },
    {
      icon: 'cellphone',
      title: 'Mobile Optimized',
      description: 'Generated codes are tested for high scan rates on both iOS and Android cameras.',
      color: '#ec4899'
    },
    {
      icon: 'shield-check',
      title: 'Privacy First',
      description: 'We don\'t store your data. All processing happens right inside your device.',
      color: '#3b82f6'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      
      {/* Background Blobs */}
      <View style={styles.blobContainer}>
        <LinearGradient
          colors={['#4f46e5', '#7c3aed']}
          style={[styles.blob, { left: -width * 0.3, top: -height * 0.1 }]}
        />
        <LinearGradient
          colors={['#ec4899', '#f97316']}
          style={[styles.blob, { right: -width * 0.3, top: height * 0.1 }]}
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={['#4f46e5', '#ec4899']}
              style={styles.logo}
            >
              <Icon name="qrcode-scan" size={24} color="#fff" />
            </LinearGradient>
            <Text style={styles.logoText}>Lumina<Text style={styles.logoHighlight}>QR</Text></Text>
          </View>
          
          <View style={styles.navButtons}>
            <TouchableOpacity style={styles.navButton}>
              <Text style={[styles.navButtonText, styles.activeNav]}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.navButton}
              onPress={() => navigation.navigate('Generator')}
            >
              <Text style={styles.navButtonText}>Generator</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.navButton}
              onPress={() => navigation.navigate('Privacy')}
            >
              <Text style={styles.navButtonText}>Privacy</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.launchButton}
            onPress={() => navigation.navigate('Generator')}
          >
            <Text style={styles.launchButtonText}>Launch App</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>✨ New: AI-Powered Styling</Text>
        </View>
        
        <Text style={styles.heroTitle}>
          The Future of{'\n'}
          <Text style={styles.gradientText}>QR Codes is Here</Text>
        </Text>
        
        <Text style={styles.heroSubtitle}>
          Create professional, trackable, and beautiful QR codes for your business. 
          No credit card required. Instant download.
        </Text>

        <View style={styles.buttonGroup}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Generator')}
          >
            <LinearGradient
              colors={['#4f46e5', '#7c3aed']}
              style={styles.gradientButton}
            >
              <Text style={styles.primaryButtonText}>Create Free QR</Text>
              <Icon name="arrow-right" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Learn More</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Ad Banner */}
      <View style={styles.adBanner}>
        <Text style={styles.adText}>AD SPACE / SPONSOR BANNER</Text>
      </View>

      {/* Features Section */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Why Choose LuminaQR</Text>
        
        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: feature.color + '20' }]}>
              <Icon name={feature.icon} size={28} color={feature.color} />
            </View>
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
          </View>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <LinearGradient
          colors={['#1e293b', '#0f172a']}
          style={styles.footerGradient}
        >
          <View style={styles.footerContent}>
            <View style={styles.footerSection}>
              <Text style={styles.footerLogo}>Lumina<Text style={styles.footerLogoHighlight}>QR</Text></Text>
              <Text style={styles.footerDescription}>
                LuminaQR is the professional standard for static QR code generation. 
                Secure, fast, and locally processed for maximum privacy.
              </Text>
            </View>
            
            <View style={styles.footerLinks}>
              <Text style={styles.footerLinkTitle}>Legal</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Terms')}>
                <Text style={styles.footerLink}>Terms of Service</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Privacy')}>
                <Text style={styles.footerLink}>Privacy Policy</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={styles.footerLink}>Cookie Policy</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.footerLinks}>
              <Text style={styles.footerLinkTitle}>Connect</Text>
              <TouchableOpacity>
                <Text style={styles.footerLink}>Contact Support</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={styles.footerLink}>Twitter / X</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={styles.footerLink}>GitHub</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.copyright}>
            <Text style={styles.copyrightText}>
              © {new Date().getFullYear()} LuminaQR Development Group. All Rights Reserved.
            </Text>
            <Text style={styles.madeWith}>
              Made with <Icon name="heart" size={12} color="#ef4444" /> for Privacy
            </Text>
          </View>
        </LinearGradient>
      </View>

      {/* Cookie Banner */}
      {!cookieAccepted && (
        <Animated.View 
          style={[
            styles.cookieBanner,
            { transform: [{ translateY: slideAnim }] }
          ]}
        >
          <View style={styles.cookieContent}>
            <Text style={styles.cookieText}>
              We use cookies to ensure you get the best experience on our website. 
              <Text style={styles.cookieLink}> Read Policy</Text>
            </Text>
            <TouchableOpacity style={styles.cookieButton} onPress={acceptCookies}>
              <Text style={styles.cookieButtonText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  blobContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  blob: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    opacity: 0.4,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginLeft: 8,
  },
  logoHighlight: {
    color: '#4f46e5',
  },
  navButtons: {
    flexDirection: 'row',
    display: 'none', // Hidden on mobile
  },
  navButton: {
    marginHorizontal: 8,
  },
  navButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  activeNav: {
    color: '#4f46e5',
  },
  launchButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  launchButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  hero: {
    padding: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  badge: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    marginBottom: 24,
  },
  badgeText: {
    color: '#4f46e5',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '900',
    textAlign: 'center',
    color: '#0f172a',
    lineHeight: 44,
    marginBottom: 16,
  },
  gradientText: {
    backgroundImage: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#64748b',
    lineHeight: 28,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 40,
  },
  primaryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  secondaryButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  secondaryButtonText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: 'bold',
  },
  adBanner: {
    height: 112,
    backgroundColor: '#f1f5f9',
    borderWidth: 2,
    borderColor: '#cbd5e1',
    borderStyle: 'dashed',
    borderRadius: 16,
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  adText: {
    color: '#94a3b8',
    fontWeight: '500',
    fontSize: 14,
  },
  featuresSection: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 24,
    textAlign: 'center',
  },
  featureCard: {
    backgroundColor: '#f8fafc',
    padding: 24,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 22,
  },
  footer: {
    marginTop: 40,
  },
  footerGradient: {
    padding: 24,
  },
  footerContent: {
    flexDirection: 'column',
    gap: 32,
  },
  footerSection: {
    flex: 2,
  },
  footerLogo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  footerLogoHighlight: {
    color: '#4f46e5',
  },
  footerDescription: {
    fontSize: 14,
    color: '#cbd5e1',
    lineHeight: 22,
  },
  footerLinks: {
    flex: 1,
  },
  footerLinkTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  footerLink: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 8,
  },
  copyright: {
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 24,
    marginTop: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyrightText: {
    fontSize: 12,
    color: '#64748b',
  },
  madeWith: {
    fontSize: 12,
    color: '#64748b',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cookieBanner: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  cookieContent: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 16,
  },
  cookieText: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 18,
  },
  cookieLink: {
    color: '#4f46e5',
    fontWeight: 'bold',
  },
  cookieButton: {
    backgroundColor: '#4f46e5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 120,
  },
  cookieButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});