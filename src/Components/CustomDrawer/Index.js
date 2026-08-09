import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StatusBar,
  Platform,
  Image,
  Linking,
  Share,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {SafeAreaView} from 'react-native-safe-area-context';
import getStyles from './style';
import {Images} from '../../Assets/Images';
import { useTheme } from '../../Theme/ ThemeContext';

const PACKAGE_NAME = 'com.resumeai';
const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${PACKAGE_NAME}`;
// TODO: replace with the real hosted URLs once the Lovable pages are published
const PRIVACY_POLICY_URL = 'https://resume-legal-docs.lovable.app/privacy-policy';
const TERMS_URL = 'https://resume-legal-docs.lovable.app/terms-of-service';

const CustomDrawer = ({isOpen, onClose, navigation}) => {

  const { theme } = useTheme();
  const styles = getStyles(theme);
  const drawerTranslateX = useSharedValue(isOpen ? 0 : -250);

  const handleRateApp = () => {
    const storeUri =
      Platform.OS === 'android' ? `market://details?id=${PACKAGE_NAME}` : PLAY_STORE_URL;
    Linking.openURL(storeUri).catch(() => Linking.openURL(PLAY_STORE_URL));
  };

  const handleShareApp = () => {
    Share.share({
      message: `Build a professional resume in minutes with Easy Resume: CV Maker - PDF\n${PLAY_STORE_URL}`,
    }).catch(() => {});
  };

  const handlePrivacyPolicy = () => {
    Linking.openURL(PRIVACY_POLICY_URL).catch(() => {});
  };

  const handleServiceTerms = () => {
    Linking.openURL(TERMS_URL).catch(() => {});
  };



  React.useEffect(() => {
    drawerTranslateX.value = withTiming(isOpen ? 0 : -340, {duration: 300});
  }, [isOpen]);

  const drawerStyle = useAnimatedStyle(() => ({
    transform: [{translateX: drawerTranslateX.value}],
  }));

  return (
    <>
   
      <Animated.View style={[styles.drawer, drawerStyle]}>
        <SafeAreaView edges={['top', 'right', 'bottom']} style={{flex: 1}}>
        <View style={styles.drawerContent}>
          <SafeAreaView
            edges={['right', 'bottom']}
            style={{
              flex: 1,
              alignItems: 'center',
              width: '100%',
            }}>
            <Image source={Images.logoIcon} style={styles.logoIcon} />
            <Text style={styles.title}>Easy Resume PDF</Text>
            <View style={{width: '100%', marginTop: 40}}>
              <TouchableOpacity style={styles.menuBtn} onPress={handleRateApp}>
                <Image source={Images.ratingIcon} style={styles.menuBtnIcon} />
                <Text style={styles.menuBtnText}>Rate App</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuBtn} onPress={handleShareApp}>
                <Image source={Images.shareIcon} style={styles.menuBtnIcon} />
                <Text style={styles.menuBtnText}>Share app</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuBtn} onPress={handlePrivacyPolicy}>
                <Image source={Images.termsIcon} style={styles.menuBtnIcon} />
                <Text style={styles.menuBtnText}>Privacy Policy</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuBtn} onPress={handleServiceTerms}>
                <Image source={Images.privacyIcon} style={styles.menuBtnIcon} />
                <Text style={styles.menuBtnText}>Service Terms</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
        </SafeAreaView>
      </Animated.View>

      {isOpen && (
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>
      )}
    </>
  );
};

export default CustomDrawer;
