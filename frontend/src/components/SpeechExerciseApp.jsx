import React, { useState } from 'react';
import ExerciseSelector from './ExerciseSelector';
import SpeechExercise from './SpeechExercise';
import ExerciseResults from './ExerciseResults';
import './SpeechExerciseApp.css';

const SpeechExerciseApp = () => {
  const [currentView, setCurrentView] = useState('selector'); // selector, exercise, results
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [exerciseResults, setExerciseResults] = useState(null);
  const [userProgress, setUserProgress] = useState({
    completedExercises: [],
    totalAttempts: 0,
    averageAccuracy: 0,
    bestAccuracy: 0
  });

  const handleSelectExercise = (exercise) => {
    setSelectedExercise(exercise);
    setCurrentView('exercise');
  };

  const handleBackToSelector = () => {
    setCurrentView('selector');
    setSelectedExercise(null);
  };

  const handleExerciseComplete = (results) => {
    console.log('handleExerciseComplete called with:', results);
    setExerciseResults(results);
    
    // Update user progress
    setUserProgress(prev => {
      const newCompletedExercises = [...prev.completedExercises, results];
      const allAttempts = newCompletedExercises.flatMap(r => r.attempts);
      const allAccuracies = allAttempts.map(a => a.accuracy);
      
      return {
        completedExercises: newCompletedExercises,
        totalAttempts: prev.totalAttempts + results.attempts.length,
        averageAccuracy: allAccuracies.length > 0 
          ? Math.round(allAccuracies.reduce((sum, acc) => sum + acc, 0) / allAccuracies.length)
          : 0,
        bestAccuracy: Math.max(prev.bestAccuracy, results.bestAttempt?.accuracy || 0)
      };
    });
    
    console.log('Setting currentView to results');
    setCurrentView('results');
  };

  const handleNewExercise = () => {
    setCurrentView('selector');
    setSelectedExercise(null);
    setExerciseResults(null);
  };

  const handleRetryExercise = (exercise) => {
    setSelectedExercise(exercise);
    setCurrentView('exercise');
    setExerciseResults(null);
  };

  const renderProgressStats = () => {
    if (userProgress.completedExercises.length === 0) return null;

    return (
      <div className="progress-stats">
        <h3>📊 Your Progress</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{userProgress.completedExercises.length}</div>
            <div className="stat-label">Exercises Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{userProgress.totalAttempts}</div>
            <div className="stat-label">Total Attempts</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{userProgress.averageAccuracy}%</div>
            <div className="stat-label">Average Accuracy</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{userProgress.bestAccuracy}%</div>
            <div className="stat-label">Best Accuracy</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="speech-exercise-app">
      {console.log('Current view:', currentView, 'Selected exercise:', selectedExercise, 'Exercise results:', exerciseResults)}
      <header className="app-header">
        <h1>🎯 Voice Accuracy Trainer</h1>
        <p className="app-description">
          Improve your speech clarity and pronunciation through interactive exercises
        </p>
      </header>

      {currentView === 'selector' && (
        <div className="selector-view">
          {renderProgressStats()}
          <ExerciseSelector onSelectExercise={handleSelectExercise} />
        </div>
      )}

      {currentView === 'exercise' && selectedExercise && (
        <div className="exercise-view">
          <SpeechExercise
            exercise={selectedExercise}
            onBack={handleBackToSelector}
            onComplete={handleExerciseComplete}
          />
        </div>
      )}

      {currentView === 'results' && exerciseResults && (
        <div className="results-view">
          <ExerciseResults
            results={exerciseResults}
            onNewExercise={handleNewExercise}
            onRetry={handleRetryExercise}
          />
        </div>
      )}

      <footer className="app-footer">
        <div className="footer-content">
          <p>💡 <strong>Tips:</strong> Use headphones for better accuracy • Speak in a quiet environment • Practice regularly for best results</p>
          <p>🔊 Powered by Azure Speech Services</p>
        </div>
      </footer>
    </div>
  );
};

export default SpeechExerciseApp;
