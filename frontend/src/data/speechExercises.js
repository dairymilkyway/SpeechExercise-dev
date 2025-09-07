// Speech exercise data and configuration
export const exerciseTypes = {
  PRONUNCIATION: 'pronunciation',
  FLUENCY: 'fluency',
  TONGUE_TWISTERS: 'tongue_twisters',
  READING: 'reading',
  CONVERSATION: 'conversation'
};

export const difficultyLevels = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
};

// Exercise data
export const speechExercises = {
  [exerciseTypes.PRONUNCIATION]: [
    {
      id: 'pron_1',
      title: 'Basic Vowel Sounds',
      difficulty: difficultyLevels.BEGINNER,
      targetText: 'The cat sat on the mat. Pete meets Eve at the beach.',
      description: 'Practice clear vowel pronunciation',
      focusPoints: ['Clear vowels', 'Mouth position', 'Sound clarity'],
      timeLimit: 30
    },
    {
      id: 'pron_2',
      title: 'Consonant Clusters',
      difficulty: difficultyLevels.INTERMEDIATE,
      targetText: 'Strong spring streams splash through thick thickets.',
      description: 'Focus on consonant clusters like str, spl, thr',
      focusPoints: ['Consonant clarity', 'Sound blending', 'Articulation'],
      timeLimit: 45
    },
    {
      id: 'pron_3',
      title: 'Advanced Phonemes',
      difficulty: difficultyLevels.ADVANCED,
      targetText: 'The azure measure of leisure brings pleasure beyond treasure.',
      description: 'Practice challenging sounds like zh, sh, ch',
      focusPoints: ['Complex sounds', 'Sound distinction', 'Precision'],
      timeLimit: 60
    }
  ],

  [exerciseTypes.FLUENCY]: [
    {
      id: 'flu_1',
      title: 'Simple Sentences',
      difficulty: difficultyLevels.BEGINNER,
      targetText: 'I like to read books. Books help me learn new things. Learning is fun and exciting.',
      description: 'Practice smooth, connected speech',
      focusPoints: ['Smooth flow', 'Natural pace', 'Connected words'],
      timeLimit: 20
    },
    {
      id: 'flu_2',
      title: 'Complex Paragraphs',
      difficulty: difficultyLevels.INTERMEDIATE,
      targetText: 'Technology has revolutionized the way we communicate, learn, and work. From smartphones to artificial intelligence, these innovations continue to shape our daily lives in unprecedented ways.',
      description: 'Maintain fluency with longer, complex sentences',
      focusPoints: ['Consistent pace', 'Natural pauses', 'Breath control'],
      timeLimit: 40
    },
    {
      id: 'flu_3',
      title: 'Technical Discourse',
      difficulty: difficultyLevels.ADVANCED,
      targetText: 'The implementation of machine learning algorithms requires careful consideration of data preprocessing, feature engineering, and model validation techniques to ensure robust and generalizable results.',
      description: 'Master fluency with technical vocabulary',
      focusPoints: ['Technical terms', 'Professional pace', 'Confidence'],
      timeLimit: 50
    }
  ],

  [exerciseTypes.TONGUE_TWISTERS]: [
    {
      id: 'twist_1',
      title: 'Peter Piper',
      difficulty: difficultyLevels.BEGINNER,
      targetText: 'Peter Piper picked a peck of pickled peppers.',
      description: 'Classic tongue twister for P sounds',
      focusPoints: ['P sound clarity', 'Rhythm', 'Accuracy'],
      timeLimit: 15
    },
    {
      id: 'twist_2',
      title: 'She Sells Seashells',
      difficulty: difficultyLevels.INTERMEDIATE,
      targetText: 'She sells seashells by the seashore. The shells she sells are surely seashells.',
      description: 'Practice S and SH sound combinations',
      focusPoints: ['S/SH distinction', 'Speed', 'Precision'],
      timeLimit: 25
    },
    {
      id: 'twist_3',
      title: 'Advanced Challenge',
      difficulty: difficultyLevels.ADVANCED,
      targetText: 'How much wood would a woodchuck chuck if a woodchuck could chuck wood? A woodchuck would chuck as much wood as a woodchuck could chuck if a woodchuck could chuck wood.',
      description: 'Complex tongue twister with multiple sounds',
      focusPoints: ['Multiple sounds', 'Speed maintenance', 'Clarity'],
      timeLimit: 35
    }
  ],

  [exerciseTypes.READING]: [
    {
      id: 'read_1',
      title: 'News Article',
      difficulty: difficultyLevels.BEGINNER,
      targetText: 'Local weather today will be sunny with temperatures reaching 75 degrees. Light winds from the west at 5 miles per hour. Perfect conditions for outdoor activities.',
      description: 'Practice reading news-style content',
      focusPoints: ['Clear delivery', 'Natural intonation', 'Information clarity'],
      timeLimit: 30
    },
    {
      id: 'read_2',
      title: 'Story Excerpt',
      difficulty: difficultyLevels.INTERMEDIATE,
      targetText: 'The old lighthouse stood majestically on the rocky cliff, its beacon cutting through the thick fog that had settled over the harbor. Ships relied on its guiding light to navigate safely home.',
      description: 'Practice expressive reading with narrative text',
      focusPoints: ['Expression', 'Emotion', 'Storytelling pace'],
      timeLimit: 45
    },
    {
      id: 'read_3',
      title: 'Academic Text',
      difficulty: difficultyLevels.ADVANCED,
      targetText: 'The phenomenon of neuroplasticity demonstrates the brain\'s remarkable ability to reorganize itself throughout life. This capacity for adaptation occurs through the formation of new neural connections and the strengthening of existing pathways.',
      description: 'Master academic and scientific reading',
      focusPoints: ['Technical vocabulary', 'Formal tone', 'Comprehension'],
      timeLimit: 60
    }
  ],

  [exerciseTypes.CONVERSATION]: [
    {
      id: 'conv_1',
      title: 'Daily Greetings',
      difficulty: difficultyLevels.BEGINNER,
      targetText: 'Hello, how are you today? I am doing well, thank you for asking. The weather is beautiful, isn\'t it?',
      description: 'Practice casual conversation starters',
      focusPoints: ['Natural tone', 'Friendly delivery', 'Question intonation'],
      timeLimit: 25
    },
    {
      id: 'conv_2',
      title: 'Business Discussion',
      difficulty: difficultyLevels.INTERMEDIATE,
      targetText: 'I would like to discuss the quarterly results with the team. The numbers show significant improvement compared to last quarter. We should celebrate this achievement.',
      description: 'Practice professional conversation',
      focusPoints: ['Professional tone', 'Confidence', 'Clear communication'],
      timeLimit: 35
    },
    {
      id: 'conv_3',
      title: 'Debate Response',
      difficulty: difficultyLevels.ADVANCED,
      targetText: 'While I understand your perspective, I believe there are additional factors we must consider. The evidence suggests that alternative approaches might yield better long-term results.',
      description: 'Practice persuasive and analytical speech',
      focusPoints: ['Persuasive tone', 'Logic flow', 'Respectful disagreement'],
      timeLimit: 40
    }
  ]
};

// Accuracy calculation utilities
export const calculateAccuracy = (targetText, spokenText) => {
  if (!targetText || !spokenText) return 0;

  const target = targetText.toLowerCase().replace(/[^\w\s]/g, '').split(' ');
  const spoken = spokenText.toLowerCase().replace(/[^\w\s]/g, '').split(' ');
  
  let matches = 0;
  const maxLength = Math.max(target.length, spoken.length);
  
  // Simple word matching algorithm
  for (let i = 0; i < Math.min(target.length, spoken.length); i++) {
    if (target[i] === spoken[i]) {
      matches++;
    } else if (target[i] && spoken[i] && levenshteinDistance(target[i], spoken[i]) <= 2) {
      // Allow for small spelling/pronunciation differences
      matches += 0.5;
    }
  }
  
  return Math.round((matches / target.length) * 100);
};

// Calculate similarity between two words
export const levenshteinDistance = (str1, str2) => {
  const matrix = [];
  
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  
  return matrix[str2.length][str1.length];
};

// Get performance feedback
export const getPerformanceFeedback = (accuracy, timeUsed, timeLimit) => {
  const feedback = [];
  
  if (accuracy >= 90) {
    feedback.push({ type: 'success', message: 'Excellent pronunciation and accuracy!' });
  } else if (accuracy >= 75) {
    feedback.push({ type: 'good', message: 'Good job! Minor improvements needed.' });
  } else if (accuracy >= 60) {
    feedback.push({ type: 'warning', message: 'Fair attempt. Focus on clarity and pace.' });
  } else {
    feedback.push({ type: 'error', message: 'Needs improvement. Try speaking more clearly and slowly.' });
  }
  
  if (timeUsed < timeLimit * 0.7) {
    feedback.push({ type: 'info', message: 'You finished quickly! Try taking more time for clarity.' });
  } else if (timeUsed > timeLimit) {
    feedback.push({ type: 'warning', message: 'Take your time, but try to maintain a steady pace.' });
  }
  
  return feedback;
};
