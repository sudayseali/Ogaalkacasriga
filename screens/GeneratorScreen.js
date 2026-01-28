import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  Image
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as ImagePicker from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function GeneratorScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('url');
  const [url, setUrl] = useState('');
  const [wifiData, setWifiData] = useState({
    ssid: '',
    password: '',
    type: 'WPA'
  });
  const [contactData, setContactData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [colors, setColors] = useState({
    dark: '#0f172a',
    light: '#ffffff'
  });
  const [logo, setLogo] = useState(null);

  const handleGenerate = async () => {
    let qrText = '';
    
    if (activeTab === 'url') {
      if (!url.trim()) {
        Alert.alert('Error', 'Please enter a URL');
        return;
      }
      qrText = url;
    } else if (activeTab === 'wifi') {
      if (!wifiData.ssid.trim()) {
        Alert.alert('Error', 'Enter WiFi Name');
        return;
      }
      qrText = `WIFI:S:${wifiData.ssid};T:${wifiData.type};P:${wifiData.password};;`;
    } else if (activeTab === 'vcard') {
      if (!contactData.name.trim()) {
        Alert.alert('Error', 'Enter Name');
        return;
      }
      qrText = `BEGIN:VCARD\nVERSION:3.0\nN:${contactData.name}\nTEL:${contactData.phone}\nEMAIL:${contactData.email}\nEND:VCARD`;
    }

    // Save to AsyncStorage
    await AsyncStorage.setItem('qrText', qrText);
    await AsyncStorage.setItem('qrColorDark', colors.dark);
    await AsyncStorage.setItem('qrColorLight', colors.light);
    if (logo) {
      await AsyncStorage.setItem('qrLogo', logo);
    } else {
      await AsyncStorage.removeItem('qrLogo');
    }

    navigation.navigate('Result');
  };

  const pickLogo = () => {
    ImagePicker.launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: true,
        quality: 0.8,
      },
      (response) => {
        if (response.assets && response.assets[0]) {
          const base64 = `data:${response.assets[0].type};base64,${response.assets[0].base64}`;
          setLogo(base64);
        }
      }
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerLogo}>Lumina<Text style={styles.headerLogoHighlight}>QR</Text></Text>
          <View style={styles.proBadge}>
            <Text style={styles.proBadgeText}>Professional Studio Mode</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Create QR Code</Text>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'url' && styles.activeTab]}
            onPress={() => setActiveTab('url')}
          >
            <Text style={[styles.tabText, activeTab === 'url' && styles.activeTabText]}>Link</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'wifi' && styles.activeTab]}
            onPress={() => setActiveTab('wifi')}
          >
            <Text style={[styles.tabText, activeTab === 'wifi' && styles.activeTabText]}>WiFi</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'vcard' && styles.activeTab]}
            onPress={() => setActiveTab('vcard')}
          >
            <Text style={[styles.tabText, activeTab === 'vcard' && styles.activeTabText]}>Contact</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.formCard}>
          {/* URL Form */}
          {activeTab === 'url' && (
            <View style={styles.formSection}>
              <Text style={styles.label}>Destination URL</Text>
              <TextInput
                style={styles.input}
                placeholder="https://www.example.com"
                placeholderTextColor="#94a3b8"
                value={url}
                onChangeText={setUrl}
                keyboardType="url"
                autoCapitalize="none"
              />
            </View>
          )}

          {/* WiFi Form */}
          {activeTab === 'wifi' && (
            <View style={styles.formSection}>
              <Text style={styles.label}>Network Name</Text>
              <TextInput
                style={styles.input}
                placeholder="SSID"
                placeholderTextColor="#94a3b8"
                value={wifiData.ssid}
                onChangeText={(text) => setWifiData({...wifiData, ssid: text})}
              />
              
              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Password</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Key"
                    placeholderTextColor="#94a3b8"
                    value={wifiData.password}
                    onChangeText={(text) => setWifiData({...wifiData, password: text})}
                    secureTextEntry
                  />
                </View>
                <View style={styles.halfInput}>
                  <Text style={styles.label}>Security</Text>
                  <View style={styles.selectContainer}>
                    <Text style={styles.selectText}>
                      {wifiData.type === 'WPA' ? 'WPA/WPA2' : 'None'}
                    </Text>
                    <Icon name="chevron-down" size={20} color="#64748b" />
                  </View>
                  <TouchableOpacity
                    style={styles.selectOverlay}
                    onPress={() => {
                      Alert.alert(
                        'Select Security',
                        '',
                        [
                          {
                            text: 'WPA/WPA2',
                            onPress: () => setWifiData({...wifiData, type: 'WPA'})
                          },
                          {
                            text: 'None',
                            onPress: () => setWifiData({...wifiData, type: 'nopass', password: ''})
                          }
                        ],
                        { cancelable: true }
                      );
                    }}
                  />
                </View>
              </View>
            </View>
          )}

          {/* Contact Form */}
          {activeTab === 'vcard' && (
            <View style={styles.formSection}>
              <View style={styles.row}>
                <View style={styles.halfInput}>
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#94a3b8"
                    value={contactData.name}
                    onChangeText={(text) => setContactData({...contactData, name: text})}
                  />
                </View>
                <View style={styles.halfInput}>
                  <TextInput
                    style={styles.input}
                    placeholder="Phone"
                    placeholderTextColor="#94a3b8"
                    value={contactData.phone}
                    onChangeText={(text) => setContactData({...contactData, phone: text})}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>
              
              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#94a3b8"
                value={contactData.email}
                onChangeText={(text) => setContactData({...contactData, email: text})}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          )}

          {/* Appearance Section */}
          <View style={styles.appearanceSection}>
            <View style={styles.sectionHeader}>
              <Icon name="palette" size={20} color="#4f46e5" />
              <Text style={styles.sectionTitle}>Appearance</Text>
            </View>

            <View style={styles.colorPickerRow}>
              <View style={styles.colorPicker}>
                <Text style={styles.colorLabel}>Foreground</Text>
                <View style={styles.colorInputRow}>
                  <TouchableOpacity
                    style={[styles.colorPreview, { backgroundColor: colors.dark }]}
                    onPress={() => {
                      // In a real app, use a color picker component
                      Alert.prompt(
                        'Enter Hex Color',
                        'e.g., #0f172a',
                        [
                          {
                            text: 'Cancel',
                            style: 'cancel'
                          },
                          {
                            text: 'OK',
                            onPress: (color) => {
                              if (/^#[0-9A-F]{6}$/i.test(color)) {
                                setColors({...colors, dark: color});
                              }
                            }
                          }
                        ],
                        'plain-text',
                        colors.dark
                      );
                    }}
                  />
                  <Text style={styles.colorName}>Dark</Text>
                </View>
              </View>

              <View style={styles.colorPicker}>
                <Text style={styles.colorLabel}>Background</Text>
                <View style={styles.colorInputRow}>
                  <TouchableOpacity
                    style={[styles.colorPreview, { backgroundColor: colors.light, borderWidth: 1, borderColor: '#e2e8f0' }]}
                    onPress={() => {
                      Alert.prompt(
                        'Enter Hex Color',
                        'e.g., #ffffff',
                        [
                          {
                            text: 'Cancel',
                            style: 'cancel'
                          },
                          {
                            text: 'OK',
                            onPress: (color) => {
                              if (/^#[0-9A-F]{6}$/i.test(color)) {
                                setColors({...colors, light: color});
                              }
                            }
                          }
                        ],
                        'plain-text',
                        colors.light
                      );
                    }}
                  />
                  <Text style={styles.colorName}>Light</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.logoUpload} onPress={pickLogo}>
              <View style={styles.logoUploadContent}>
                <Text style={styles.logoUploadText}>Upload Logo / Icon</Text>
                <Icon name="cloud-upload" size={24} color="#64748b" />
              </View>
              {logo && (
                <Text style={styles.logoStatus}>Logo Selected!</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Generate Button */}
          <TouchableOpacity style={styles.generateButton} onPress={handleGenerate}>
            <LinearGradient
              colors={['#0f172a', '#1e293b']}
              style={styles.generateButtonGradient}
            >
              <Text style={styles.generateButtonText}>Generate & Preview</Text>
              <Icon name="arrow-right" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLogo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  headerLogoHighlight: {
    color: '#4f46e5',
  },
  proBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  proBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 16,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#4f46e5',
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#64748b',
  },
  activeTabText: {
    color: '#fff',
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  formSection: {
    marginBottom: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64748b',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: '#0f172a',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  halfInput: {
    flex: 1,
  },
  selectContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
  },
  selectText: {
    fontSize: 16,
    color: '#0f172a',
  },
  selectOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  appearanceSection: {
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 24,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
    marginLeft: 8,
  },
  colorPickerRow: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
  },
  colorPicker: {
    flex: 1,
  },
  colorLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64748b',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  colorInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorPreview: {
    width: 40,
    height: 40,
    borderRadius: 12,
  },
  colorName: {
    fontSize: 14,
    color: '#64748b',
  },
  logoUpload: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
  },
  logoUploadContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoUploadText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  logoStatus: {
    fontSize: 12,
    color: '#4f46e5',
    marginTop: 8,
  },
  generateButton: {
    marginTop: 24,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  generateButtonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 16,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
});