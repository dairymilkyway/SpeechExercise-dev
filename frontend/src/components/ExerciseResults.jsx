import React from 'react';
import { getPerformanceFeedback } from '../data/speechExercises';
import './ExerciseResults.css';

const ExerciseResults = ({ results, onNewExercise, onRetry }) => {
  console.log('ExerciseResults received:', results);
  
  const { exercise, attempts, bestAttempt, totalTime } = results;
  
  console.log('Extracted data:', { exercise, attempts, bestAttempt, totalTime });
  
  const feedback = bestAttempt 
    ? getPerformanceFeedback(bestAttempt.accuracy, bestAttempt.duration, exercise.timeLimit)
    : [];

  const getAccuracyGrade = (accuracy) => {
    if (accuracy >= 95) return { grade: 'A+', color: '#28a745', emoji: '🏆' };
    if (accuracy >= 90) return { grade: 'A', color: '#28a745', emoji: '🌟' };
    if (accuracy >= 85) return { grade: 'B+', color: '#20c997', emoji: '🎉' };
    if (accuracy >= 80) return { grade: 'B', color: '#20c997', emoji: '👍' };
    if (accuracy >= 75) return { grade: 'B-', color: '#ffc107', emoji: '👌' };
    if (accuracy >= 70) return { grade: 'C+', color: '#ffc107', emoji: '📈' };
    if (accuracy >= 65) return { grade: 'C', color: '#fd7e14', emoji: '💪' };
    if (accuracy >= 60) return { grade: 'C-', color: '#fd7e14', emoji: '📚' };
    return { grade: 'D', color: '#dc3545', emoji: '🎯' };
  };

  const accuracyInfo = bestAttempt ? getAccuracyGrade(bestAttempt.accuracy) : null;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getImprovementTips = (accuracy) => {
    const tips = [];
    
    if (accuracy < 70) {
      tips.push("🗣️ Focus on speaking more slowly and clearly");
      tips.push("👂 Listen to native speakers and practice pronunciation");
      tips.push("📖 Break down difficult words syllable by syllable");
    } else if (accuracy < 85) {
      tips.push("🎯 Work on specific sounds that you find challenging");
      tips.push("📝 Practice reading aloud regularly");
      tips.push("🔄 Record yourself and compare with target pronunciation");
    } else {
      tips.push("🌟 Excellent work! Try more advanced exercises");
      tips.push("🚀 Focus on natural intonation and rhythm");
      tips.push("💬 Practice conversational speech patterns");
    }
    
    return tips;
  };

  return (
    <div className="exercise-results">
      <div className="results-header">
        <h2>🎊 Exercise Complete!</h2>
        <h3>{exercise?.title || 'Unknown Exercise'}</h3>
      </div>

      {!attempts || attempts.length === 0 ? (
        <div className="no-attempts">
          <h3>⚠️ No Valid Attempts Recorded</h3>
          <p>It looks like no successful attempts were recorded during this exercise.</p>
          <p>This might happen if:</p>
          <ul>
            <li>The microphone didn't pick up your voice clearly</li>
            <li>You didn't speak during the recording</li>
            <li>There was a technical issue with speech recognition</li>
          </ul>
          <div className="action-buttons">
            <button onClick={() => onRetry(exercise)} className="retry-btn">
              🔄 Try Exercise Again
            </button>
            <button onClick={onNewExercise} className="new-exercise-btn">
              🎯 Choose Different Exercise
            </button>
          </div>
        </div>
      ) : (
        <>
          {bestAttempt && (
            <div className="score-overview">
              <div className="main-score">
                <div className="accuracy-circle" style={{ borderColor: accuracyInfo.color }}>
                  <span className="accuracy-value" style={{ color: accuracyInfo.color }}>
                    {bestAttempt.accuracy}%
                  </span>
                  <span className="accuracy-grade" style={{ color: accuracyInfo.color }}>
                    {accuracyInfo.grade}
                  </span>
                </div>
                <div className="grade-info">
                  <span className="grade-emoji">{accuracyInfo.emoji}</span>
                  <span className="grade-text">Your Best Performance</span>
                </div>
              </div>
            </div>
          )}

      <div className="results-grid">
        <div className="stats-card">
          <h4>📊 Performance Statistics</h4>
          <div className="stat-item">
            <span className="stat-label">Total Attempts:</span>
            <span className="stat-value">{attempts.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Best Accuracy:</span>
            <span className="stat-value" style={{ color: accuracyInfo?.color }}>
              {bestAttempt?.accuracy || 0}%
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Time Used:</span>
            <span className="stat-value">{formatTime(totalTime)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Time Limit:</span>
            <span className="stat-value">{formatTime(exercise.timeLimit)}</span>
          </div>
          {bestAttempt && (
            <div className="stat-item">
              <span className="stat-label">Best Attempt Duration:</span>
              <span className="stat-value">{formatTime(bestAttempt.duration)}</span>
            </div>
          )}
        </div>

        <div className="feedback-card">
          <h4>💬 Performance Feedback</h4>
          {feedback.length > 0 ? (
            <div className="feedback-list">
              {feedback.map((item, index) => (
                <div key={index} className={`feedback-item ${item.type}`}>
                  {item.message}
                </div>
              ))}
            </div>
          ) : (
            <p>Complete at least one attempt to receive feedback.</p>
          )}
        </div>

        <div className="tips-card">
          <h4>💡 Improvement Tips</h4>
          <div className="tips-list">
            {getImprovementTips(bestAttempt?.accuracy || 0).map((tip, index) => (
              <div key={index} className="tip-item">
                {tip}
              </div>
            ))}
          </div>
        </div>

        {bestAttempt && (
          <div className="transcript-card">
            <h4>📝 Your Best Attempt</h4>
            <div className="original-text">
              <strong>Original Text:</strong>
              <p>{exercise.targetText}</p>
            </div>
            <div className="spoken-text">
              <strong>What You Said:</strong>
              <p>{bestAttempt.transcript}</p>
            </div>
            <div className="accuracy-breakdown">
              <strong>Accuracy:</strong> {bestAttempt.accuracy}%
            </div>
          </div>
        )}
      </div>

      {attempts.length > 1 && (
        <div className="attempts-history">
          <h4>📈 All Attempts</h4>
          <div className="attempts-list">
            {attempts.map((attempt, index) => (
              <div key={index} className="attempt-item">
                <div className="attempt-header">
                  <span className="attempt-number">Attempt {index + 1}</span>
                  <span className="attempt-accuracy" 
                        style={{ color: getAccuracyGrade(attempt.accuracy).color }}>
                    {attempt.accuracy}%
                  </span>
                </div>
                <div className="attempt-details">
                  <small>Duration: {formatTime(attempt.duration)}</small>
                </div>
                <div className="attempt-transcript">
                  {attempt.transcript.substring(0, 100)}
                  {attempt.transcript.length > 100 && '...'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

          <div className="action-buttons">
            <button onClick={() => onRetry(exercise)} className="retry-btn">
              🔄 Try This Exercise Again
            </button>
            <button onClick={onNewExercise} className="new-exercise-btn">
              🎯 Choose New Exercise
            </button>
          </div>

          <div className="motivational-message">
            {bestAttempt?.accuracy >= 90 ? (
              <p>🌟 Outstanding performance! You're mastering speech clarity!</p>
            ) : bestAttempt?.accuracy >= 75 ? (
              <p>👍 Great progress! Keep practicing to reach even higher accuracy!</p>
            ) : bestAttempt?.accuracy >= 60 ? (
              <p>📈 Good effort! Regular practice will help you improve!</p>
            ) : (
              <p>🎯 Every expert was once a beginner. Keep practicing - you've got this!</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ExerciseResults;
