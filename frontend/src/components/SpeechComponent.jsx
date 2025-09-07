import { useState } from 'react';
import useAzureSpeech from '../hooks/useAzureSpeech';
import './SpeechComponent.css';

const SpeechComponent = () => {
  const [textToSpeak, setTextToSpeak] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [selectedVoice, setSelectedVoice] = useState('en-US-JennyNeural');
  
  const {
    isListening,
    transcript,
    isLoading,
    error,
    startListening,
    startContinuousListening,
    stopListening,
    speak,
    stopSpeaking,
    clearTranscript,
    clearError
  } = useAzureSpeech();

  const languages = [
    { code: 'en-US', name: 'English (US)' },
    { code: 'en-GB', name: 'English (UK)' },
    { code: 'es-ES', name: 'Spanish (Spain)' },
    { code: 'fr-FR', name: 'French (France)' },
    { code: 'de-DE', name: 'German (Germany)' },
    { code: 'it-IT', name: 'Italian (Italy)' },
    { code: 'pt-BR', name: 'Portuguese (Brazil)' },
    { code: 'ja-JP', name: 'Japanese (Japan)' },
    { code: 'ko-KR', name: 'Korean (Korea)' },
    { code: 'zh-CN', name: 'Chinese (Mandarin, Simplified)' }
  ];

  const voices = {
    'en-US': ['en-US-JennyNeural', 'en-US-GuyNeural', 'en-US-AriaNeural'],
    'en-GB': ['en-GB-SoniaNeural', 'en-GB-RyanNeural'],
    'es-ES': ['es-ES-ElviraNeural', 'es-ES-AlvaroNeural'],
    'fr-FR': ['fr-FR-DeniseNeural', 'fr-FR-HenriNeural'],
    'de-DE': ['de-DE-KatjaNeural', 'de-DE-ConradNeural'],
    'it-IT': ['it-IT-ElsaNeural', 'it-IT-DiegoNeural'],
    'pt-BR': ['pt-BR-FranciscaNeural', 'pt-BR-AntonioNeural'],
    'ja-JP': ['ja-JP-NanamiNeural', 'ja-JP-KeitaNeural'],
    'ko-KR': ['ko-KR-SunHiNeural', 'ko-KR-InJoonNeural'],
    'zh-CN': ['zh-CN-XiaoxiaoNeural', 'zh-CN-YunyangNeural']
  };

  const handleSpeak = async () => {
    if (!textToSpeak.trim()) {
      return;
    }
    
    try {
      await speak(textToSpeak, selectedVoice);
    } catch (err) {
      console.error('Speech error:', err);
    }
  };

  const testCredentials = () => {
    console.log('Testing Azure credentials...');
    console.log('VITE_AZURE_SPEECH_KEY exists:', !!import.meta.env.VITE_AZURE_SPEECH_KEY);
    console.log('VITE_AZURE_SPEECH_REGION:', import.meta.env.VITE_AZURE_SPEECH_REGION);
    console.log('Key length:', import.meta.env.VITE_AZURE_SPEECH_KEY?.length);
  };

  const checkMicrophone = async () => {
    try {
      console.log('Checking microphone access...');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log('Microphone access granted!');
      stream.getTracks().forEach(track => track.stop());
    } catch (err) {
      console.error('Microphone access error:', err);
    }
  };

  return (
    <div className="speech-component">
      <h2>Azure Speech Service Demo</h2>
      
      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={clearError}>Clear Error</button>
        </div>
      )}

      {/* Debug Section */}
      <div className="section">
        <h3>🔧 Debug Tools</h3>
        <div className="controls">
          <button onClick={testCredentials} className="secondary-button">
            Test Azure Credentials
          </button>
          <button onClick={checkMicrophone} className="secondary-button">
            Test Microphone Access
          </button>
        </div>
        <p><small>Check browser console (F12) for debug information</small></p>
      </div>

      {/* Speech-to-Text Section */}
      <div className="section">
        <h3>Speech to Text</h3>
        
        <div className="controls">
          <select 
            value={selectedLanguage} 
            onChange={(e) => setSelectedLanguage(e.target.value)}
            disabled={isListening}
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
          
          <button 
            onClick={() => startListening(selectedLanguage)}
            disabled={isListening || isLoading}
            className="primary-button"
          >
            {isListening ? 'Listening...' : 'Start Single Recognition'}
          </button>
          
          <button 
            onClick={() => startContinuousListening(selectedLanguage)}
            disabled={isListening || isLoading}
            className="primary-button"
          >
            Start Continuous Recognition
          </button>
          
          <button 
            onClick={stopListening}
            disabled={!isListening}
            className="secondary-button"
          >
            Stop Listening
          </button>
          
          <button 
            onClick={clearTranscript}
            disabled={isListening}
            className="secondary-button"
          >
            Clear
          </button>
        </div>

        <div className="transcript-container">
          <h4>Transcript:</h4>
          <div className="transcript">
            {transcript || 'Your speech will appear here...'}
          </div>
        </div>
      </div>

      {/* Text-to-Speech Section */}
      <div className="section">
        <h3>Text to Speech</h3>
        
        <div className="controls">
          <select 
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value)}
            disabled={isLoading}
          >
            {voices[selectedLanguage]?.map(voice => (
              <option key={voice} value={voice}>
                {voice}
              </option>
            ))}
          </select>
        </div>

        <textarea
          value={textToSpeak}
          onChange={(e) => setTextToSpeak(e.target.value)}
          placeholder="Enter text to speak..."
          rows={4}
          disabled={isLoading}
          className="text-input"
        />
        
        <div className="controls">
          <button 
            onClick={handleSpeak}
            disabled={isLoading || !textToSpeak.trim()}
            className="primary-button"
          >
            {isLoading ? 'Speaking...' : 'Speak'}
          </button>
          
          <button 
            onClick={stopSpeaking}
            disabled={!isLoading}
            className="secondary-button"
          >
            Stop Speaking
          </button>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="status">
        <div className={`indicator ${isListening ? 'active' : ''}`}>
          🎤 {isListening ? 'Listening' : 'Not Listening'}
        </div>
        <div className={`indicator ${isLoading ? 'active' : ''}`}>
          🔊 {isLoading ? 'Speaking' : 'Ready'}
        </div>
      </div>
    </div>
  );
};

export default SpeechComponent;
