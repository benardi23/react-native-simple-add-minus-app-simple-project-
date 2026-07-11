import { StatusBar } from 'expo-status-bar';
import { Pressable,StyleSheet, Text, View, Button,Image } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Counter: {count}</Text>
        <Image
      source={{
        uri: 'https://img.magnific.com/premium-vector/percent-arrow-up-down-flat-icon-isolated-percentage-increase-decrease-symbols_1124941-134.jpg',
      }}
      style={{ width: 400, height: 350 }}
    />
      <Pressable
  style={styles.btn}
  onPress={() => setCount(count + 1)}
>
  <Text>Increase</Text>
</Pressable>
      <Pressable
    style={styles.btn}
    onPress={() => setCount(count - 1)}
  >
    <Text>decrease</Text>
  </Pressable>

  <Pressable
    style={styles.btn}
    onPress={() => setCount(0)}
  >
    <Text>Reset</Text>
  </Pressable>
       
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
    marginBottom: 20,
  },
  btn:{
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 8,
    overflow: 'hidden',
    width:60,
    height:29,
    marginBottom:20,

  }
});