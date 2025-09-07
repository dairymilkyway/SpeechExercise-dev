import React, { useState } from 'react';
import * as SpeechSDK from 'microsoft-cognitiveservices-speech-sdk';

const SimpleSpeechTest = () => {
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState('');

  const testSpeech = async () => {
    try {
      setError('');
      setIsListening(true);
      
      // Get credentials
      const speechKey = import.meta.env.VITE_AZURE_SPEECH_KEY;
      const serviceRegion = import.meta.env.VITE_AZURE_SPEECH_REGION;
      
      console.log('Credentials check:', {
        hasKey: !!speechKey,
        keyLength: speechKey?.length,
        region: serviceRegion
      });
      
      if (!speechKey || !serviceRegion) {
        throw new Error('Missing Azure credentials');
      }
      
      // Check microphone
      console.log('Requesting microphone access...');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      console.log('Microphone access granted');
      
      // Create speech config
      console.log('Creating speech config...');
      const speechConfig = SpeechSDK.SpeechConfig.fromSubscription(speechKey, serviceRegion);
      speechConfig.speechRecognitionLanguage = 'en-US';
      
      // Create audio config
      console.log('Creating audio config...');
      const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
      
      // Create recognizer
      console.log('Creating recognizer...');
      const recognizer = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);
      
      console.log('Starting recognition...');
      recognizer.recognizeOnceAsync(
        (result) => {
          console.log('Recognition completed:', result);
          setIsListening(false);
          
          if (result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
            setTranscript(result.text);
          } else if (result.reason === SpeechSDK.ResultReason.NoMatch) {
            setError('No speech was recognized');
          } else if (result.reason === SpeechSDK.ResultReason.Canceled) {
            const cancellation = SpeechSDK.CancellationDetails.fromResult(result);
            setError(`Recognition canceled: ${cancellation.reason} - ${cancellation.errorDetails}`);
          }
          
          recognizer.close();
        },
        (err) => {
          console.error('Recognition error:', err);
          setError(`Recognition error: ${err}`);
          setIsListening(false);
          recognizer.close();
        }
      );
      
    } catch (err) {
      console.error('Setup error:', err);
      setError(err.message);
      setIsListening(false);
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid #007bff', margin: '20px', borderRadius: '8px' }}>
      <h3>🧪 Simple Speech Test</h3>
      <button 
        onClick={testSpeech} 
        disabled={isListening}
        style={{ 
          padding: '10px 20px', 
          fontSize: '16px', 
          backgroundColor: isListening ? '#ccc' : '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px' 
        }}
      >
        {isListening ? 'Listening...' : 'Test Speech Recognition'}
      </button>
      
      {error && (
        <div style={{ color: 'red', marginTop: '10px', padding: '10px', backgroundColor: '#ffe6e6' }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {transcript && (
        <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#e6ffe6' }}>
          <strong>Transcript:</strong> {transcript}
        </div>
      )}
      
      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        Open browser console (F12) to see detailed logs
      </p>
    </div>
  );
};

export default SimpleSpeechTest;
