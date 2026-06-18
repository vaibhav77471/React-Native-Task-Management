
import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Header = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons name="chevron-back" size={22} color={Colors.textPrimary} />
      </TouchableOpacity>
      <Text style={styles.title}> Today's tasks</Text>

      <TouchableOpacity style={styles.iconButton}>
        <Ionicons name="notifications-outline" size={22} color={Colors.textPrimary} />
      </TouchableOpacity>

    </View>
  );
};


const styles = StyleSheet.create({
  container: {
   flexDirection: 'row',
   alignItems: 'center',
   justifyContent: 'space-between',
   paddingHorizontal: 16,
   paddingVertical: 12,
  },
  iconButton: {
   width:40,
   height:40,
   borderRadius:12,
   backgroundColor: Colors.surface,
   alignItems:'center',
   justifyContent:'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
      color: Colors.textPrimary,
  },
});

export default Header;