import React, { useState, useEffect, useRef } from 'react';
import useAzureSpeech from '../hooks/useAzureSpeech';
import { calculateAccuracy, getPerformanceFeedback } from '../data/speechExercises';
import './SpeechExercise.css';

const SpeechExercise = ({ exercise, onBack, onComplete }) => {
  const [phase, setPhase] = useState('preparation'); // preparation, practicing, completed
  const [startTime, setStartTime] = useState(null);
  const [showText, setShowText] = useState(true);
  const [attempts, setAttempts] = useState([]);
  const [currentAttempt, setCurrentAttempt] = useState(null);
  const [countdown, setCountdown] = useState(0);
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const countdownRef = useRef(null);
  const redirectRef = useRef(null);
  
  const {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    clearTranscript,
    clearError
  } = useAzureSpeech();

  useEffect(() => {
    return () => {
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
      if (redirectRef.current) {
        clearTimeout(redirectRef.current);
      }
    };
  }, []);

  // TODO: Add auto-stop functionality later
  // useEffect(() => {
  //   if (transcript && !isListening && currentAttempt && !currentAttempt.completed && phase === 'practicing') {
  //     console.log('Auto-stopping recording due to transcript received:', transcript);
  //     setTimeout(() => {
  //       handleStopRecording();
  //     }, 500);
  //   }
  // }, [transcript, isListening, currentAttempt, phase]);

  // Auto-redirect when "Recording Complete - Processing Results..." is shown
  useEffect(() => {
    if (transcript && !isListening && currentAttempt && phase === 'practicing') {
      console.log('Auto-completing exercise after transcript received');
      
      // Auto-redirect to results after 3-5 seconds
      redirectRef.current = setTimeout(() => {
        handleStopRecording();
      }, 4000); // 4 seconds to show the "Processing Results" message
    }
  }, [transcript, isListening, currentAttempt, phase]);

  const startCountdown = () => {
    setIsCountingDown(true);
    setCountdown(3);
    
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownRef.current);
          setIsCountingDown(false);
          handleStartRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleStartExercise = () => {
    setPhase('practicing');
    setStartTime(Date.now());
    clearTranscript();
    clearError();
    
    // Automatically start countdown after a brief moment
    setTimeout(() => {
      startCountdown();
    }, 500);
  };

  const handleStartRecording = async () => {
    setCurrentAttempt({
      startTime: Date.now(),
      transcript: '',
      completed: false
    });
    
    // Clear previous transcript to show fresh results
    clearTranscript();
    
    await startListening('en-US');
  };

  const handleStopRecording = () => {
    const endTime = Date.now();
    const duration = currentAttempt ? (endTime - currentAttempt.startTime) / 1000 : 0;
    
    stopListening();
    setIsProcessing(true);
    
    if (transcript && currentAttempt) {
      const accuracy = calculateAccuracy(exercise.targetText, transcript);
      const newAttempt = {
        ...currentAttempt,
        endTime,
        duration,
        transcript,
        accuracy,
        completed: true
      };
      
      setAttempts(prev => {
        const updatedAttempts = [...prev, newAttempt];
        
        // Auto-redirect to results after 3 seconds
        redirectRef.current = setTimeout(() => {
          const totalTime = startTime ? (Date.now() - startTime) / 1000 : 30;
          const bestAttempt = updatedAttempts.length > 0 ? updatedAttempts[updatedAttempts.length - 1] : null;
          
          const results = {
            exercise,
            attempts: updatedAttempts,
            bestAttempt,
            totalTime,
            completed: true
          };
          
          onComplete(results);
        }, 3000);
        
        return updatedAttempts;
      });
      setCurrentAttempt(null);
    }
  };

  const handleCompleteExercise = () => {
    const totalTime = startTime ? (Date.now() - startTime) / 1000 : 30;
    
    // Use the most recent attempt as the best attempt since we only do one attempt
    const bestAttempt = attempts.length > 0 ? attempts[attempts.length - 1] : null;
    
    console.log('Completing exercise with attempts:', attempts);
    console.log('Best attempt:', bestAttempt);
    
    const results = {
      exercise,
      attempts,
      bestAttempt,
      totalTime,
      completed: true
    };
    
    console.log('Results being passed to onComplete:', results);
    onComplete(results);
  };

  const getBestAccuracy = () => {
    if (attempts.length === 0) return 0;
    return Math.max(...attempts.map(a => a.accuracy));
  };

  const getAccuracyColor = (accuracy) => {
    if (accuracy >= 90) return '#28a745';
    if (accuracy >= 80) return '#20c997';
    if (accuracy >= 70) return '#ffc107';
    if (accuracy >= 60) return '#fd7e14';
    return '#dc3545';
  };



  if (phase === 'preparation') {
    return (
      <div className="speech-exercise preparation">
        <div className="exercise-header">
          <button onClick={onBack} className="back-btn">← Back to Exercises</button>
          <h2>{exercise.title}</h2>
        </div>

        <div className="exercise-info">
          <div className="info-card">
            <h3>📋 Exercise Details</h3>
            <p><strong>Type:</strong> {exercise.type}</p>
            <p><strong>Difficulty:</strong> {exercise.difficulty}</p>
            <p><strong>Description:</strong> {exercise.description}</p>
          </div>

          <div className="info-card">
            <h3>🎯 Focus Points</h3>
            <ul>
              {exercise.focusPoints.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="info-card target-text">
            <h3>📖 Text to Practice</h3>
            <div className="text-display">
              {exercise.targetText}
            </div>
          </div>

          <div className="info-card">
            <h3>ℹ️ Instructions</h3>
            <ol>
              <li>Click "Start Exercise" to begin</li>
              <li>After 3-second countdown, recording will start automatically</li>
              <li>Speak clearly and at a natural pace</li>
              <li>Your accuracy will be tracked in real-time</li>
              <li>Click "Stop Recording" when you're done with an attempt</li>
              <li>Exercise will complete automatically after recording</li>
            </ol>
          </div>
        </div>

        <button onClick={handleStartExercise} className="start-btn">
          🚀 Start Exercise
        </button>
      </div>
    );
  }

  if (phase === 'practicing') {
    return (
      <div className="speech-exercise practicing">
        <div className="exercise-header">
          <button onClick={onBack} className="back-btn">← Back</button>
          <h2>{exercise.title}</h2>
          <div className="session-status">
            🎯 Continuous Practice Session
          </div>
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={clearError}>Clear Error</button>
          </div>
        )}

        <div className="practice-area">
          <div className="text-section">
            <div className="controls">
              <button 
                onClick={() => setShowText(!showText)}
                className="toggle-text-btn"
              >
                {showText ? '🙈 Hide Text' : '👁️ Show Text'}
              </button>
            </div>
            
            {showText && (
              <div className="target-text-display">
                <h3>📖 Practice Text:</h3>
                <div className="text-to-read">
                  {exercise.targetText}
                </div>
              </div>
            )}
          </div>

          <div className="recording-section">
            <div className="recording-controls">
              {isListening ? (
                <button 
                  onClick={handleStopRecording}
                  className="record-btn stop"
                >
                  ⏹️ Stop Recording
                </button>
              ) : isCountingDown ? (
                <div className="preparing-message">
                  � Preparing to record...
                </div>
              ) : transcript ? (
                <div className="completion-message">
                  ✅ Recording Complete - Processing Results...
                </div>
              ) : (
                <div className="waiting-message">
                  ⏳ Starting recording session...
                </div>
              )}
            </div>

            {!transcript && (
              <div className={`status-indicator ${isListening ? 'listening' : ''}`}>
                {isListening ? '🔴 Recording...' : isCountingDown ? '⏰ Get Ready...' : '🔄 Initializing...'}
              </div>
            )}

            {isListening && transcript && (
              <div className="live-accuracy" 
                   style={{ 
                     background: `linear-gradient(135deg, ${getAccuracyColor(calculateAccuracy(exercise.targetText, transcript))} 0%, ${getAccuracyColor(calculateAccuracy(exercise.targetText, transcript))}aa 100%)`,
                     borderColor: getAccuracyColor(calculateAccuracy(exercise.targetText, transcript))
                   }}>
                <div className="live-accuracy-label">Live Accuracy:</div>
                <div className="live-accuracy-value">
                  {calculateAccuracy(exercise.targetText, transcript)}%
                </div>
              </div>
            )}

            {transcript && (
              <div className="transcript-section">
                <h4>Your Speech:</h4>
                <div className="transcript-display">
                  {transcript}
                </div>
                <div className="accuracy-display">
                  Accuracy: {calculateAccuracy(exercise.targetText, transcript)}%
                </div>
              </div>
            )}
          </div>

          {attempts.length > 0 && (
            <div className="attempts-summary">
              <h3>📊 Attempts Summary</h3>
              <div className="best-score">
                Best Accuracy: <span className="score">{getBestAccuracy()}%</span>
              </div>
              <div className="attempts-count">
                Total Attempts: {attempts.length}
              </div>
            </div>
          )}
        </div>

        {isCountingDown && (
          <div className="countdown-overlay">
            <div className="countdown-content">
              <div className="countdown-number">{countdown}</div>
              <div className="countdown-text">Get Ready...</div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default SpeechExercise;
