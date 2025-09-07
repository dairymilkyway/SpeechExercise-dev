import { useCallback, useState, useRef } from 'react';
import * as SpeechSDK from 'microsoft-cognitiveservices-speech-sdk';

const useAzureSpeech = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const recognizerRef = useRef(null);
  const synthesizerRef = useRef(null);

  // Initialize Speech Config
  const getSpeechConfig = useCallback(() => {
    const speechKey = import.meta.env.VITE_AZURE_SPEECH_KEY;
    const serviceRegion = import.meta.env.VITE_AZURE_SPEECH_REGION;
    
    console.log('Speech Config Debug:', {
      hasKey: !!speechKey,
      keyLength: speechKey?.length,
      region: serviceRegion
    });
    
    if (!speechKey || !serviceRegion) {
      throw new Error('Azure Speech Service credentials not found. Please check your .env file.');
    }
    
    return SpeechSDK.SpeechConfig.fromSubscription(speechKey, serviceRegion);
  }, []);

  // Check microphone permissions
  const checkMicrophonePermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop()); // Stop the stream immediately
      return true;
    } catch (err) {
      console.error('Microphone permission error:', err);
      setError(`Microphone permission denied: ${err.message}`);
      return false;
    }
  }, []);

  // Speech-to-Text functionality
  const startListening = useCallback(async (language = 'en-US') => {
    try {
      console.log('Starting speech recognition...');
      
      // Check microphone permission first
      const hasPermission = await checkMicrophonePermission();
      if (!hasPermission) {
        return;
      }

      const speechConfig = getSpeechConfig();
      speechConfig.speechRecognitionLanguage = language;
      
      console.log('Creating audio config...');
      const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
      const recognizer = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);
      
      recognizerRef.current = recognizer;
      setIsListening(true);
      setError(null);
      setTranscript('');

      console.log('Starting recognition...');

      recognizer.recognizeOnceAsync(
        (result) => {
          console.log('Recognition result:', result);
          setIsListening(false);
          
          switch (result.reason) {
            case SpeechSDK.ResultReason.RecognizedSpeech:
              console.log('Recognized text:', result.text);
              setTranscript(result.text);
              break;
            case SpeechSDK.ResultReason.NoMatch:
              console.log('No match found');
              setError('No speech could be recognized. Please speak clearly and try again.');
              break;
            case SpeechSDK.ResultReason.Canceled:
              const cancellation = SpeechSDK.CancellationDetails.fromResult(result);
              console.log('Recognition canceled:', cancellation);
              if (cancellation.reason === SpeechSDK.CancellationReason.Error) {
                setError(`Recognition error: ${cancellation.errorDetails}`);
              } else {
                setError(`Recognition canceled: ${cancellation.reason}`);
              }
              break;
            default:
              console.log('Unknown result reason:', result.reason);
              setError('Unknown error occurred during recognition');
          }
          
          recognizer.close();
          recognizerRef.current = null;
        },
        (err) => {
          console.error('Recognition error:', err);
          setError(`Recognition failed: ${err}`);
          setIsListening(false);
          recognizer.close();
          recognizerRef.current = null;
        }
      );

    } catch (err) {
      console.error('Speech recognition setup error:', err);
      setError(err.message);
      setIsListening(false);
    }
  }, [getSpeechConfig, checkMicrophonePermission]);

  // Continuous Speech-to-Text
  const startContinuousListening = useCallback(async (language = 'en-US') => {
    try {
      console.log('Starting continuous speech recognition...');
      
      // Check microphone permission first
      const hasPermission = await checkMicrophonePermission();
      if (!hasPermission) {
        return;
      }

      const speechConfig = getSpeechConfig();
      speechConfig.speechRecognitionLanguage = language;
      
      const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
      const recognizer = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);
      
      recognizerRef.current = recognizer;
      setIsListening(true);
      setError(null);

      recognizer.recognizing = (s, e) => {
        console.log('Recognizing:', e.result.text);
        setTranscript(e.result.text);
      };

      recognizer.recognized = (s, e) => {
        console.log('Recognized:', e.result.text);
        if (e.result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
          setTranscript(prev => prev + ' ' + e.result.text);
        }
      };

      recognizer.canceled = (s, e) => {
        console.log('Recognition canceled:', e);
        setIsListening(false);
        const cancellation = SpeechSDK.CancellationDetails.fromResult(e.result);
        if (cancellation.reason === SpeechSDK.CancellationReason.Error) {
          setError(`Recognition error: ${cancellation.errorDetails}`);
        } else {
          setError(`Recognition canceled: ${cancellation.reason}`);
        }
        recognizer.stopContinuousRecognitionAsync();
      };

      recognizer.sessionStopped = (s, e) => {
        console.log('Session stopped');
        setIsListening(false);
        recognizer.stopContinuousRecognitionAsync();
      };

      recognizer.startContinuousRecognitionAsync(
        () => {
          console.log('Continuous recognition started successfully');
        },
        (err) => {
          console.error('Failed to start continuous recognition:', err);
          setError(`Failed to start continuous recognition: ${err}`);
          setIsListening(false);
        }
      );

    } catch (err) {
      console.error('Continuous speech recognition setup error:', err);
      setError(err.message);
      setIsListening(false);
    }
  }, [getSpeechConfig, checkMicrophonePermission]);

  const stopListening = useCallback(() => {
    if (recognizerRef.current) {
      recognizerRef.current.stopContinuousRecognitionAsync();
      recognizerRef.current.close();
      recognizerRef.current = null;
    }
    setIsListening(false);
  }, []);

  // Text-to-Speech functionality
  const speak = useCallback((text, voice = 'en-US-JennyNeural') => {
    return new Promise((resolve, reject) => {
      try {
        setIsLoading(true);
        setError(null);

        const speechConfig = getSpeechConfig();
        speechConfig.speechSynthesisVoiceName = voice;
        
        const audioConfig = SpeechSDK.AudioConfig.fromDefaultSpeakerOutput();
        const synthesizer = new SpeechSDK.SpeechSynthesizer(speechConfig, audioConfig);
        
        synthesizerRef.current = synthesizer;

        synthesizer.speakTextAsync(
          text,
          (result) => {
            setIsLoading(false);
            if (result.reason === SpeechSDK.ResultReason.SynthesizingAudioCompleted) {
              resolve(result);
            } else {
              reject(new Error('Speech synthesis failed'));
            }
            synthesizer.close();
            synthesizerRef.current = null;
          },
          (err) => {
            setIsLoading(false);
            setError(err);
            reject(err);
            synthesizer.close();
            synthesizerRef.current = null;
          }
        );
      } catch (err) {
        setIsLoading(false);
        setError(err.message);
        reject(err);
      }
    });
  }, [getSpeechConfig]);

  const stopSpeaking = useCallback(() => {
    if (synthesizerRef.current) {
      synthesizerRef.current.close();
      synthesizerRef.current = null;
    }
    setIsLoading(false);
  }, []);

  return {
    // States
    isListening,
    transcript,
    isLoading,
    error,
    
    // Speech-to-Text methods
    startListening,
    startContinuousListening,
    stopListening,
    
    // Text-to-Speech methods
    speak,
    stopSpeaking,
    
    // Utility
    clearTranscript: () => setTranscript(''),
    clearError: () => setError(null),
  };
};

export default useAzureSpeech;
