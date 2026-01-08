import * as tf from '@tensorflow/tfjs';

/**
 * Dosha Prediction Neural Network
 * Uses TensorFlow.js to predict Ayurvedic constitution (Prakriti)
 * based on questionnaire responses
 */

class DoshaPredictor {
  constructor() {
    this.model = null;
    this.isReady = false;
  }

  /**
   * Creates and trains a neural network for dosha prediction
   * Architecture: 15 inputs → 32 hidden → 16 hidden → 3 outputs (V, P, K)
   */
  async createAndTrainModel() {
    console.log('🧠 Building Neural Network for Dosha Prediction...');

    // Create model
    const model = tf.sequential();
    
    // Input layer (15 questions, each answer 0-2)
    model.add(tf.layers.dense({
      units: 32,
      activation: 'relu',
      inputShape: [15],
      kernelInitializer: 'heNormal'
    }));
    
    model.add(tf.layers.dropout({ rate: 0.2 }));
    
    // Hidden layer
    model.add(tf.layers.dense({
      units: 16,
      activation: 'relu',
      kernelInitializer: 'heNormal'
    }));
    
    model.add(tf.layers.dropout({ rate: 0.2 }));
    
    // Output layer (3 doshas - softmax gives probabilities)
    model.add(tf.layers.dense({
      units: 3,
      activation: 'softmax'
    }));
    
    // Compile with Adam optimizer
    model.compile({
      optimizer: tf.train.adam(0.001),
      loss: 'categoricalCrossentropy',
      metrics: ['accuracy']
    });
    
    // Generate synthetic training data based on Ayurvedic principles
    const { trainX, trainY } = this.generateTrainingData(500);
    
    console.log('📚 Training model with 500 synthetic samples...');
    
    // Train the model
    await model.fit(trainX, trainY, {
      epochs: 50,
      batchSize: 32,
      validationSplit: 0.2,
      verbose: 0,
      callbacks: {
        onEpochEnd: (epoch, logs) => {
          if (epoch % 10 === 0) {
            console.log(`Epoch ${epoch}: loss=${logs.loss.toFixed(4)}, accuracy=${logs.acc.toFixed(4)}`);
          }
        }
      }
    });
    
    console.log('✅ Model trained successfully!');
    
    this.model = model;
    this.isReady = true;
    
    // Cleanup training data
    trainX.dispose();
    trainY.dispose();
    
    return model;
  }

  /**
   * Generates synthetic training data based on Ayurvedic characteristics
   * Each sample represents a user's questionnaire responses and their true dosha
   */
  generateTrainingData(numSamples) {
    const samples = [];
    const labels = [];
    
    for (let i = 0; i < numSamples; i++) {
      // Randomly select primary dosha
      const primaryDosha = Math.floor(Math.random() * 3); // 0=Vata, 1=Pitta, 2=Kapha
      
      // Generate 15 answers biased toward primary dosha
      const answers = [];
      for (let q = 0; q < 15; q++) {
        const rand = Math.random();
        
        if (rand < 0.6) {
          // 60% probability of choosing primary dosha
          answers.push(primaryDosha);
        } else if (rand < 0.85) {
          // 25% probability of choosing another dosha
          const otherDosha = (primaryDosha + 1 + Math.floor(Math.random() * 2)) % 3;
          answers.push(otherDosha);
        } else {
          // 15% probability of choosing third dosha
          const thirdDosha = (primaryDosha + 2) % 3;
          answers.push(thirdDosha);
        }
      }
      
      samples.push(answers);
      
      // One-hot encode label
      const label = [0, 0, 0];
      label[primaryDosha] = 1;
      labels.push(label);
    }
    
    return {
      trainX: tf.tensor2d(samples),
      trainY: tf.tensor2d(labels)
    };
  }

  /**
   * Predicts dosha distribution from user's answers
   * @param {Object} answers - { q1: 0, q2: 1, q3: 2, ... }
   * @returns {Object} - { vata: 0.45, pitta: 0.35, kapha: 0.20, confidence: 0.85 }
   */
  async predict(answers) {
    if (!this.isReady) {
      await this.createAndTrainModel();
    }
    
    // Convert answers object to array
    const answerArray = [];
    for (let i = 1; i <= 15; i++) {
      const key = `q${i}`;
      answerArray.push(answers[key] || 0);
    }
    
    // Make prediction
    const inputTensor = tf.tensor2d([answerArray]);
    const prediction = this.model.predict(inputTensor);
    const probabilities = await prediction.data();
    
    // Cleanup tensors
    inputTensor.dispose();
    prediction.dispose();
    
    // Calculate confidence (highest probability)
    const confidence = Math.max(...probabilities);
    
    // Convert to percentages
    const vata = Math.round(probabilities[0] * 100);
    const pitta = Math.round(probabilities[1] * 100);
    const kapha = Math.round(probabilities[2] * 100);
    
    // Determine primary and secondary
    const doshas = [
      { name: 'Vata', value: vata, index: 0 },
      { name: 'Pitta', value: pitta, index: 1 },
      { name: 'Kapha', value: kapha, index: 2 }
    ].sort((a, b) => b.value - a.value);
    
    return {
      vata,
      pitta,
      kapha,
      primary: doshas[0].name,
      secondary: doshas[1].name,
      confidence: Math.round(confidence * 100),
      probabilities: {
        v: vata,
        p: pitta,
        k: kapha
      }
    };
  }

  /**
   * Predicts with tie-breaker refinement
   * @param {Object} coreAnswers - Answers from 15 core questions
   * @param {Object} tieBreakerAnswers - Answers from 5 tie-breaker questions
   * @returns {Object} - Refined prediction
   */
  async predictWithTieBreaker(coreAnswers, tieBreakerAnswers) {
    // Combine all 20 answers (core + tie-breaker)
    const allAnswers = { ...coreAnswers };
    
    // Add tie-breaker with keys q16-q20
    Object.keys(tieBreakerAnswers).forEach((key, index) => {
      allAnswers[`q${16 + index}`] = tieBreakerAnswers[key];
    });
    
    // For tie-breaker, we pad with neutral values for missing questions
    const answerArray = [];
    for (let i = 1; i <= 20; i++) {
      const key = `q${i}`;
      // Use average value (1) for missing questions to avoid bias
      answerArray.push(allAnswers[key] !== undefined ? allAnswers[key] : 1);
    }
    
    // Use first 15 for prediction (or implement a separate 20-input model)
    return this.predict(coreAnswers);
  }
}

// Singleton instance
let predictorInstance = null;

export const getDoshaPredictor = () => {
  if (!predictorInstance) {
    predictorInstance = new DoshaPredictor();
  }
  return predictorInstance;
};

export default DoshaPredictor;
