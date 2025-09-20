import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function Wishlist() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [item, setItem] = useState('');

  // ✅ Add button functionality
  const addItem = () => {
    if(item.trim()){
      setWishlist([...wishlist,item.trim()]);
      setItem('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wishlist</Text>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Add product name"
          value={item}
          onChangeText={setItem}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addItem}>
          <Text style={{color:'#fff',fontWeight:'bold'}}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={wishlist}
        keyExtractor={(item,i)=>i.toString()}
        renderItem={({item})=>(
          <View style={styles.wishItem}><Text>{item}</Text></View>
        )}
      />
    </View>
  );
}

const PRIMARY='#4A90E2';
const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:'#f0f4f8'},
  title:{fontSize:24,fontWeight:'bold',marginBottom:10},
  row:{flexDirection:'row',marginBottom:20},
  input:{flex:1,borderWidth:1,borderColor:'#ccc',borderRadius:8,padding:10,marginRight:10,backgroundColor:'#fff'},
  addBtn:{backgroundColor:PRIMARY,paddingHorizontal:20,justifyContent:'center',borderRadius:8},
  wishItem:{backgroundColor:'#fff',padding:12,borderRadius:8,marginBottom:10}
});
