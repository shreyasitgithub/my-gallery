import React, { useState } from 'react';
import { View, Button, TextInput, Image, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { addImage } from '../utils/storage';
import useSpeech from '../utils/speech';
import { v4 as uuidv4 } from 'uuid';

export default function AddImageScreen({ navigation }) {
  const [photo, setPhoto] = useState(null);
  const [caption, setCaption] = useState('');
  const { listening, startListening, stopListening, lastTranscript } = useSpeech();

  React.useEffect(() => {
    if (lastTranscript) setCaption(prev => (prev ? prev + ' ' + lastTranscript : lastTranscript));
  }, [lastTranscript]);

  async function pickImage() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return alert('Permission required');
    const res = await ImagePicker.launchImageLibraryAsync({ quality: 0.8, base64: false });
    if (!res.cancelled) setPhoto(res.uri);
  }

  async function takePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return alert('Camera permission required');
    const res = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (!res.cancelled) setPhoto(res.uri);
  }

  async function onSave() {
    if (!photo) return alert('Please choose a photo');
    const id = uuidv4();
    // For native, you can optionally copy to app document folder:
    let storedUri = photo;
    if (Platform.OS !== 'web') {
      const dest = `${FileSystem.documentDirectory}images/${id}.jpg`;
      await FileSystem.makeDirectoryAsync(`${FileSystem.documentDirectory}images`, { intermediates: true });
      await FileSystem.copyAsync({ from: photo, to: dest });
      storedUri = dest;
    } else {
      // web: keep data URL or the blob URL
    }
    await addImage({ id, uri: storedUri, caption, createdAt: new Date().toISOString() });
    navigation.goBack();
  }

  return (
    <View style={{ padding: 16 }}>
      <Button title="Pick from Library" onPress={pickImage} />
      <Button title="Open Camera" onPress={takePhoto} />
      {photo && <Image source={{ uri: photo }} style={{ width: '100%', height: 300, marginVertical: 12 }} />}
      <TextInput placeholder="Caption (type or use voice)" value={caption} onChangeText={setCaption} style={{ borderWidth:1, padding:8 }} />
      <Button title={listening ? "Stop Listening" : "Use Voice Caption"} onPress={() => (listening ? stopListening() : startListening())} />
      <Button title="Save" onPress={onSave} />
    </View>
  );
}
