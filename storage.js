import AsyncStorage from '@react-native-async-storage/async-storage';

const IMAGES_KEY = 'MY_GALLERY_IMAGES_v1'; // allow versioning

export async function loadImages() {
  const raw = await AsyncStorage.getItem(IMAGES_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveImages(items) {
  await AsyncStorage.setItem(IMAGES_KEY, JSON.stringify(items));
}

export async function addImage(item) {
  const list = await loadImages();
  list.unshift(item);
  await saveImages(list);
}
