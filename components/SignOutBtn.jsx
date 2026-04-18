// import { useClerk } from '@clerk/clerk-expo';
import * as Linking from 'expo-linking';
import { Text, TouchableOpacity, Alert } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';  // your global theme

export const SignOutButton = () => {
    // Temporarily disabled Clerk authentication for build
    // const { signOut } = useClerk();
    const { isDark } = useContext(ThemeContext); // use global theme

    const handleSignOut = async () => {
        // Temporarily just show alert
        Alert.alert('Authentication Temporarily Disabled', 'Sign out functionality disabled for build');
    };

    return (
        <TouchableOpacity onPress={handleSignOut} style={{ padding: 8 }}>
            <Text style={{ color: isDark ? '#fff' : '#000', fontFamily: 'SpaceGrotesk-SemiBold', fontSize: 16 }}>
                Sign out
            </Text>
        </TouchableOpacity>
    );
};
