import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Linking,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const profile = {
  name: 'นายจิรกิตติ์ โลหะวาทิน',
  studentId: '663450173-3',
  program: 'วิทยาการคอมพิวเตอร์เอกสารสนเทศ',
  faculty: 'คณะสหวิทยาการ',
  email: 'Jirakitt.l@kkumail.com',
};

// ธีมสีประจำมหาวิทยาลัยขอนแก่น (สีเลือดหมู)
const KKU_MAROON = '#8B1538';
const KKU_MAROON_DARK = '#5E0E24';
const KKU_GOLD = '#D4AF37';

export default function HomeScreen() {
  const openLink = (url: string) => {
    Linking.openURL(url).catch((err) =>
      console.error('ไม่สามารถเปิดลิงก์ได้', err)
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[KKU_MAROON_DARK, KKU_MAROON, '#C4234F']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerBg}
      />

      <ThemedView style={styles.scrollContent} lightColor="transparent" darkColor="transparent">
        {/* รูปโปรไฟล์ */}
        <View style={styles.avatarWrapper}>
          <Image
            source={require('@/assets/images/profile.jpg')}
            style={styles.avatar}
            contentFit="cover"
          />
        </View>

        {/* ชื่อ */}
        <ThemedText type="title" style={styles.name}>
          {profile.name}
        </ThemedText>
        <ThemedText style={styles.subtitle}>{profile.faculty}</ThemedText>

        {/* การ์ดข้อมูล */}
        <View style={styles.card}>
          <InfoRow
            icon={<Ionicons name="id-card-outline" size={22} color={KKU_MAROON} />}
            label="รหัสนักศึกษา"
            value={profile.studentId}
          />
          <View style={styles.divider} />
          <InfoRow
            icon={<Ionicons name="school-outline" size={22} color={KKU_MAROON} />}
            label="หลักสูตร"
            value={profile.program}
          />
        </View>

        {/* ปุ่มติดต่อ */}
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          ช่องทางติดต่อ
        </ThemedText>
        <View style={styles.contactRow}>
          <ContactButton
            icon={<Ionicons name="mail" size={24} color="#fff" />}
            label="Email"
            color={KKU_MAROON}
            onPress={() => openLink(`mailto:${profile.email}`)}
          />
          <ContactButton
            icon={<FontAwesome5 name="facebook" size={22} color="#fff" />}
            label="Facebook"
            color="#1877F2"
            onPress={() => openLink('https://www.facebook.com/xom.khrab.bbb')}
          />
          <ContactButton
            icon={<Ionicons name="logo-instagram" size={24} color="#fff" />}
            label="Instagram"
            color="#E1306C"
            onPress={() => openLink('https://www.instagram.com/ohm_khrabbbb/')}
          />
          <ContactButton
            icon={<Ionicons name="logo-github" size={24} color="#fff" />}
            label="GitHub"
            color="#333"
            onPress={() => openLink('https://github.com/Merder1112')}
          />
        </View>

        {/* แถบสีทองประจำมหาวิทยาลัย */}
        <View style={styles.footerBar} />
        <ThemedText style={styles.footerText}>
          มหาวิทยาลัยขอนแก่น • Khon Kaen University
        </ThemedText>
      </ThemedView>
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>{icon}</View>
      <View>
        <ThemedText style={styles.infoLabel}>{label}</ThemedText>
        <ThemedText style={styles.infoValue}>{value}</ThemedText>
      </View>
    </View>
  );
}

function ContactButton({
  icon,
  label,
  color,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.contactBtnWrapper} onPress={onPress}>
      <View style={[styles.contactBtn, { backgroundColor: color }]}>
        {icon}
      </View>
      <ThemedText style={styles.contactLabel}>{label}</ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF6EF',
  },
  headerBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  scrollContent: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
  },
  avatarWrapper: {
    padding: 6,
    backgroundColor: '#fff',
    borderRadius: 100,
    borderWidth: 3,
    borderColor: KKU_GOLD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  name: {
    marginTop: 16,
    textAlign: 'center',
    color: '#000000',
  },
  subtitle: {
    fontSize: 14,
    color: KKU_MAROON,
    marginTop: 4,
    fontWeight: '600',
  },
  card: {
    width: '88%',
    backgroundColor: '#fff',
    borderRadius: 20,
    marginTop: 24,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: KKU_MAROON,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F4E3E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  infoLabel: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 14,
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    marginLeft: '6%',
    marginTop: 28,
    marginBottom: 12,
    color: '#374151',
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    width: '88%',
  },
  contactBtnWrapper: {
    alignItems: 'center',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  contactBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  contactLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 6,
  },
  footerBar: {
    width: 60,
    height: 4,
    backgroundColor: KKU_GOLD,
    borderRadius: 2,
    marginTop: 32,
  },
  footerText: {
    fontSize: 12,
    color: KKU_MAROON,
    marginTop: 10,
    fontWeight: '500',
  },
});