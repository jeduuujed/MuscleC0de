//_layout.tsx
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Slot, useRouter, usePathname } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

export default function Layout() {
  const [checking, setChecking] = useState(true);
  const router = useRouter();
  const pathname = usePathname(); // current screen

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // ✅ user logged in: send to /home if not already there
        if (pathname !== '/home') router.replace('/home');
      } else {
        // ✅ no user: send to login/signup screen if not already there
        if (pathname !== '/') router.replace('/');
      }
      setChecking(false);
    });
    return unsubscribe;
  }, [pathname]);

  if (checking) {
    return (
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return <Slot />;
}
