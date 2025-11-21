import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, User, Bell, Shield, CircleHelp as HelpCircle, ChevronRight, Moon, Globe } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();

  const settingsItems = [
    { icon: User, title: 'Account Settings', subtitle: 'Manage your account' },
    { icon: Bell, title: 'Notifications', subtitle: 'Push notifications, emails' },
    { icon: Shield, title: 'Privacy & Security', subtitle: 'Data protection settings' },
    { icon: Moon, title: 'Dark Mode', subtitle: 'Always on' },
    { icon: Globe, title: 'Language', subtitle: 'English' },
    { icon: HelpCircle, title: 'Help & Support', subtitle: 'FAQs, contact us' },
  ];

  return (
    <LinearGradient
      colors={['#1a1a1a', '#2a2a2a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft color="#F4B942" size={24} />
          </TouchableOpacity>
          <Text style={styles.backText}>Back</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Manage your preferences</Text>
        </View>

        <View style={styles.settingsSection}>
          {settingsItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <item.icon color="#F4B942" size={22} />
                </View>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <ChevronRight color="rgba(255, 255, 255, 0.4)" size={20} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.versionSection}>
          <Text style={styles.versionText}>App Version 1.0.0</Text>
          <Text style={styles.copyrightText}>© 2025 Car Health Monitor</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    marginBottom: 20,
  },
  backText: {
    color: '#F4B942',
    fontSize: 16,
    fontWeight: '500',
    position: 'absolute',
    left: 35,
  },
  titleSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  title: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 5,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    fontWeight: '400',
  },
  settingsSection: {
    paddingHorizontal: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(244, 185, 66, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    fontWeight: '400',
  },
  versionSection: {
    alignItems: 'center',
    paddingVertical: 40,
    marginTop: 40,
  },
  versionText: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 5,
  },
  copyrightText: {
    color: 'rgba(255, 255, 255, 0.3)',
    fontSize: 12,
    fontWeight: '400',
  },
});