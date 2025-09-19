import React from 'react';
import { SafeAreaView } from 'react-native';
import CounterApp from './CounterApp'; // Importing your CounterApp.js
import ColorChangerApp from './ColorChangerApp';


export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <CounterApp />
      <ColorChangerApp />
    </SafeAreaView>
  );
}
