import React from 'react';
import { View, Text, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Header() {
  const [profile, setProfile] = React.useState(null);

  React.useEffect(() => {
    AsyncStorage.getItem('profile').then(s => s && setProfile(JSON.parse(s)));
  }, []);

  return (
    <View style={{ flexDirection:'row', alignItems:'center', padding:12 }}>
      {profile?.picture ? <Image source={{ uri: profile.picture }} style={{ width:40, height:40, borderRadius:20 }} /> : null}
      <Text style={{ marginLeft:12, fontSize:16 }}>{profile?.name || 'Guest'}</Text>
    </View>
  );
}
