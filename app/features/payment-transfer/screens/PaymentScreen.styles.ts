import { StyleSheet } from 'react-native';
import { colors } from '@/app/shared/constants/colors';

export const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
  },
  tabBar: {
    backgroundColor: colors.backgroundPrimary,
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLighter,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'none',
  },
  tabIndicator: {
    backgroundColor: colors.primary,
    height: 3,
  },
});
