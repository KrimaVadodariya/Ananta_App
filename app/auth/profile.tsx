import { StyleSheet, TextInput, TouchableOpacity, View, Image, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { router } from 'expo-router';

export default function ProfileScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <ThemedText style={styles.plusIcon}>+</ThemedText>
        </View>
      </View>
      
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1077/1077012.png' }} 
            style={styles.iconImage} 
          />
          <TextInput
            style={styles.input}
            placeholder="Enter Full name"
            placeholderTextColor="#999"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/561/561127.png' }} 
            style={styles.iconImage} 
          />
          <TextInput
            style={styles.input}
            placeholder="Enter Username"
            placeholderTextColor="#999"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3616/3616729.png' }} 
            style={styles.iconImage} 
          />
          <TextInput
            style={styles.input}
            placeholder="User Bio/Hashtages"
            placeholderTextColor="#999"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/684/684908.png' }} 
            style={styles.iconImage} 
          />
          <TextInput
            style={styles.input}
            placeholder="Enter Location"
            placeholderTextColor="#999"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png' }} 
            style={styles.iconImage} 
          />
          <TextInput
            style={styles.input}
            placeholder="Enter Birthdate"
            placeholderTextColor="#999"
          />
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.nextButtonContainer}
        onPress={() => router.push('/(tabs)')}
      >
        <LinearGradient
          colors={[Colors.light.primary, Colors.light.primaryDark]}
          style={styles.nextButton}
        >
          <ThemedText style={styles.buttonText}>Next</ThemedText>
        </LinearGradient>
      </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: Colors.light.primary,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon: {
    fontSize: 30,
    color: Colors.light.primary,
    fontWeight: 'bold',
  },
  formContainer: {
    flex: 1,
    gap: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5E5E5',
    borderRadius: 25,
    paddingHorizontal: 20,
    height: 50,
  },
  iconImage: {
    width: 20,
    height: 20,
    marginRight: 15,
    tintColor: Colors.light.primary,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  nextButtonContainer: {
    marginTop: 40,
    marginBottom: 40,
  },
  nextButton: {
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});