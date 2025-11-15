import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard, TouchableWithoutFeedback, Image } from 'react-native';

const BmiCalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculateBMI = () => {
    const w = parseFloat(weight.replace(',', '.'));
    const h = parseFloat(height.replace(',', '.'));
    if (!w || !h || w <= 0 || h <= 0) {
      setError('Veuillez saisir des valeurs valides pour le poids et la taille.');
      setResult(null);
      return;
    }
    setError('');
    // BMI formula for height in centimeters
    const bmi = w / ((h / 100) ** 2);
    setResult(bmi.toFixed(2));
  };

  const reset = () => {
    setWeight('');
    setHeight('');
    setResult(null);
    setError('');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.title}>IMC For II-Master BDCC 1</Text>
        <Text style={styles.subtitle}>Qu'est-ce qu'IMC ?</Text>
        
        <View style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <Text style={styles.label}>Poids</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={weight}
              onChangeText={setWeight}
            />
            <Text style={styles.unit}>Kg</Text>
          </View>
          
          <View style={styles.inputRow}>
            <Text style={styles.label}>Taille</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={height}
              onChangeText={setHeight}
            />
            <Text style={styles.unit}>Cm</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.calculateButton} onPress={calculateBMI}>
          <Text style={styles.calculateButtonText}>Calculer IMC</Text>
        </TouchableOpacity>

        {error ? <Text style={styles.error}>{error}</Text> : null}
        
        {result && !error && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>Votre IMC est: {result}</Text>
            <View style={styles.imageContainer}>
              <Image 
                source={getBmiImage(parseFloat(result))} 
                style={styles.bmiImage}
                resizeMode="contain"
              />
            </View>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

function getBmiAdvice(bmi) {
  if (bmi < 18.5) return "Insuffisance pondérale (maigreur)";
  if (bmi < 25) return "Corpulence normale";
  if (bmi < 30) return "Surpoids";
  if (bmi < 35) return "Obésité modérée";
  if (bmi < 40) return "Obésité sévère";
  return "Obésité morbide ou massive";
}

function getBmiImage(bmi) {
  if (bmi < 18.5) return require('../assets/maigre.png');
  if (bmi < 25) return require('../assets/normal.png');
  if (bmi < 30) return require('../assets/surpoids.png');
  if (bmi < 35) return require('../assets/obese.png');
  return require('../assets/t_obese.png');
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#FFD700',
  },
  inputContainer: {
    marginBottom: 40,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    width: 80,
  },
  input: {
    flex: 1,
    borderBottomWidth: 2,
    borderBottomColor: '#8B5CF6',
    fontSize: 18,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginHorizontal: 20,
    textAlign: 'center',
    color: '#333',
  },
  unit: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    width: 40,
  },
  calculateButton: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignSelf: 'center',
    marginBottom: 40,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
  },
  imageContainer: {
    width: 100,
    height: 120,
    backgroundColor: '#E8F5E8',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#90EE90',
  },
  bmiImage: {
    width: 80,
    height: 100,
  },
  error: {
    color: "#D7263D",
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default BmiCalculator;
