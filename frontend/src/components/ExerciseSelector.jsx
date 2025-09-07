import React, { useState } from 'react';
import { exerciseTypes, difficultyLevels, speechExercises } from '../data/speechExercises';
import './ExerciseSelector.css';

const ExerciseSelector = ({ onSelectExercise }) => {
  const [selectedType, setSelectedType] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  const typeDisplayNames = {
    [exerciseTypes.PRONUNCIATION]: 'Pronunciation',
    [exerciseTypes.FLUENCY]: 'Fluency',
    [exerciseTypes.TONGUE_TWISTERS]: 'Tongue Twisters',
    [exerciseTypes.READING]: 'Reading',
    [exerciseTypes.CONVERSATION]: 'Conversation'
  };

  const difficultyDisplayNames = {
    [difficultyLevels.BEGINNER]: 'Beginner',
    [difficultyLevels.INTERMEDIATE]: 'Intermediate',
    [difficultyLevels.ADVANCED]: 'Advanced'
  };

  const difficultyColors = {
    [difficultyLevels.BEGINNER]: '#28a745',
    [difficultyLevels.INTERMEDIATE]: '#ffc107',
    [difficultyLevels.ADVANCED]: '#dc3545'
  };

  const getFilteredExercises = () => {
    let exercises = [];
    
    Object.entries(speechExercises).forEach(([type, exerciseList]) => {
      if (!selectedType || type === selectedType) {
        const filteredByDifficulty = exerciseList.filter(exercise => 
          !selectedDifficulty || exercise.difficulty === selectedDifficulty
        );
        exercises = exercises.concat(filteredByDifficulty.map(ex => ({ ...ex, type })));
      }
    });
    
    return exercises;
  };

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case difficultyLevels.BEGINNER: return '🟢';
      case difficultyLevels.INTERMEDIATE: return '🟡';
      case difficultyLevels.ADVANCED: return '🔴';
      default: return '⚪';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case exerciseTypes.PRONUNCIATION: return '🗣️';
      case exerciseTypes.FLUENCY: return '🌊';
      case exerciseTypes.TONGUE_TWISTERS: return '🌪️';
      case exerciseTypes.READING: return '📖';
      case exerciseTypes.CONVERSATION: return '💬';
      default: return '🎯';
    }
  };

  return (
    <div className="exercise-selector">
      <h2>🎯 Choose Your Speech Exercise</h2>
      
      <div className="filters">
        <div className="filter-group">
          <label>Exercise Type:</label>
          <select 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All Types</option>
            {Object.entries(typeDisplayNames).map(([key, name]) => (
              <option key={key} value={key}>{name}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label>Difficulty:</label>
          <select 
            value={selectedDifficulty} 
            onChange={(e) => setSelectedDifficulty(e.target.value)}
          >
            <option value="">All Levels</option>
            {Object.entries(difficultyDisplayNames).map(([key, name]) => (
              <option key={key} value={key}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="exercises-grid">
        {getFilteredExercises().map((exercise) => (
          <div 
            key={exercise.id} 
            className="exercise-card"
            onClick={() => onSelectExercise(exercise)}
          >
            <div className="exercise-header">
              <span className="exercise-icon">{getTypeIcon(exercise.type)}</span>
              <span className="difficulty-badge" style={{ backgroundColor: difficultyColors[exercise.difficulty] }}>
                {getDifficultyIcon(exercise.difficulty)} {difficultyDisplayNames[exercise.difficulty]}
              </span>
            </div>
            
            <h3>{exercise.title}</h3>
            <p className="exercise-description">{exercise.description}</p>
            
            <div className="exercise-details">
              <div className="detail-item">
                <strong>Type:</strong> {typeDisplayNames[exercise.type]}
              </div>
              <div className="detail-item">
                <strong>Time Limit:</strong> {exercise.timeLimit}s
              </div>
              <div className="detail-item">
                <strong>Focus:</strong> {exercise.focusPoints.join(', ')}
              </div>
            </div>
            
            <div className="exercise-preview">
              <strong>Preview:</strong>
              <p className="preview-text">
                {exercise.targetText.length > 80 
                  ? exercise.targetText.substring(0, 80) + '...' 
                  : exercise.targetText}
              </p>
            </div>
            
            <button className="start-exercise-btn">
              Start Exercise →
            </button>
          </div>
        ))}
      </div>
      
      {getFilteredExercises().length === 0 && (
        <div className="no-exercises">
          <p>No exercises match your current filters.</p>
          <button onClick={() => { setSelectedType(''); setSelectedDifficulty(''); }}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ExerciseSelector;
