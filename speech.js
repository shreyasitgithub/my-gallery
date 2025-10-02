import { useEffect, useState, useRef } from 'react';
import { Platform } from 'react-native';

// web implementation: Web Speech API
export default function useSpeech() {
  const [listening, setListening] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');

  useEffect(() => {
    if (Platform.OS === 'web') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) return;
      const recog = new SpeechRecognition();
      recog.lang = 'en-US';
      recog.continuous = false;
      recog.interimResults = false;

      recog.onresult = (e) => {
        const text = e.results[0][0].transcript;
        setLastTranscript(text);
      };
      recog.onerror = () => setListening(false);

      // store on ref
      (useSpeech).recog = recog;
    } else {
      // Native: try to use react-native-voice
      // The library needs installation + linking or EAS dev client; see README.
    }
  }, []);

  const startListening = () => {
    if (Platform.OS === 'web') {
      const r = (useSpeech).recog;
      if (!r) return alert('Speech recognition not available in this browser');
      r.start();
      setListening(true);
      r.onend = () => setListening(false);
    } else {
      // native: call react-native-voice start
    }
  };

  const stopListening = () => {
    if (Platform.OS === 'web') {
      const r = (useSpeech).recog; if (r) r.stop(); setListening(false);
    } else {
      // native: call react-native-voice stop
    }
  };

  return { listening, lastTranscript, startListening, stopListening };
}
