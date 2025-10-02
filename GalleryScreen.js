import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, Text, TouchableOpacity, Share } from 'react-native';
import { loadImages } from '../utils/storage';
import Header from '../components/Header';

export default function GalleryScreen({ navigation, route }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', loadLocal);
    loadLocal();
    return unsub;
  }, []);

  async function loadLocal() {
    const imgs = await loadImages();
    setItems(imgs);
  }

  async function onShare(item) {
    try {
      if (navigator && navigator.share) {
        // web
        await navigator.share({ title: item.caption || 'My Gallery', text: item.caption || '', url: item.uri });
      } else {
        await Share.share({ message: item.caption || '', url: item.uri });
      }
    } catch (e) {
      alert('Share failed: ' + e.message);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <Header />
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ flex:1, margin:4 }} onPress={() => onShare(item)}>
            <Image source={{ uri: item.uri }} style={{ width: '100%', aspectRatio: 1, borderRadius: 8 }} />
            <Text numberOfLines={2}>{item.caption}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity onPress={() => navigation.navigate('AddImage')} style={{ position:'absolute', bottom:24, right:24 }}>
        <View style={{ backgroundColor:'black', padding:16, borderRadius:999 }}>
          <Text style={{color:'white'}}>＋</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
