import React, { useState } from 'react';
import './App.css';

export default function GradeCalculator() {
  const [portfolioA, setPortfolioA] = useState([0, 0]);
  const [teachingPractice1, setTeachingPractice1] = useState([0, 0, 0]);
  const [portfolioB, setPortfolioB] = useState([0, 0, 0]);
  const [teachingPractice2, setTeachingPractice2] = useState([0, 0, 0, 0]);
  const [quizzesTasks, setQuizzesTasks] = useState([0]);

  // Labels
  const portfolioALabels = [
    'Port. #1 Reading Subskill Presentation',
    'Port. #2 Observation 1',
  ];

  const tp1Labels = [
    'TP1 Lesson Plan',
    'TP1 Teaching Performance',
    'TP1 Reflection',
  ];

  const portfolioBLabels = [
    'Port. #3 Grammar Lesson Plan',
    'Port. #4 Observation 2',
    'Port. #5 Tech Tools & AI Presentation',
  ];

  const tp2Labels = [
    'Lesson Plan for TP2',
    'TP2 Teaching Performance',
    'Integrated Skills Lesson Plan',
    'Reflection',
  ];

  const handleInputChange = (setter, stateArray, index, value) => {
    let newValue = value === '' ? '' : parseFloat(value);
    if (newValue !== '' && !isNaN(newValue)) {
      if (newValue > 5) newValue = 5;
      if (newValue < 0) newValue = 0;
    }
    const newArray = [...stateArray];
    newArray[index] = newValue;
    setter(newArray);
  };

  const avg = (arr) => {
    const validGrades = arr.map(v => typeof v === 'number' && !isNaN(v) ? v : 0);
    return validGrades.reduce((a, b) => a + b, 0) / validGrades.length;
  };

  // Calculations
  const portfolioAAvg = avg(portfolioA);
  const portfolioAContribution = portfolioAAvg * 0.15;

  const tp1Avg = avg(teachingPractice1);
  const tp1Contribution = tp1Avg * 0.25;

  const portfolioBAvg = avg(portfolioB);
  const portfolioBContribution = portfolioBAvg * 0.20;

  const tp2Avg = avg(teachingPractice2);
  const tp2Contribution = tp2Avg * 0.30;

  const quizzesContribution = avg(quizzesTasks) * 0.10;

  const finalGrade =
    portfolioAContribution +
    tp1Contribution +
    portfolioBContribution +
    tp2Contribution +
    quizzesContribution;

  const sections = [
    {
      title: 'Portfolio A',
      weightStr: '15%',
      labels: portfolioALabels,
      grades: portfolioA,
      setter: setPortfolioA,
      average: portfolioAAvg,
      contribution: portfolioAContribution,
      color: 'blue'
    },
    {
      title: 'Teaching Practice 1',
      weightStr: '25%',
      labels: tp1Labels,
      grades: teachingPractice1,
      setter: setTeachingPractice1,
      average: tp1Avg,
      contribution: tp1Contribution,
      color: 'emerald'
    },
    {
      title: 'Portfolio B',
      weightStr: '20%',
      labels: portfolioBLabels,
      grades: portfolioB,
      setter: setPortfolioB,
      average: portfolioBAvg,
      contribution: portfolioBContribution,
      color: 'purple'
    },
    {
      title: 'Teaching Practice 2',
      weightStr: '30%',
      labels: tp2Labels,
      grades: teachingPractice2,
      setter: setTeachingPractice2,
      average: tp2Avg,
      contribution: tp2Contribution,
      color: 'orange'
    },
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>Calculadora FLT</h1>
        <p>Calcula tu nota final automáticamente. Ingresa tus notas (0 a 5.0).</p>
      </header>

      <main className="main-content">
        <div className="grid">
          {sections.map((section, sIdx) => (
            <div key={section.title} className={`card ${section.color}`}>
              <div className="card-header">
                <h2>{section.title} <span>({section.weightStr})</span></h2>
              </div>
              <div className="card-body">
                {section.labels.map((label, i) => (
                  <div key={label} className="input-group">
                    <label>{label}</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={section.grades[i] === 0 ? '' : section.grades[i]}
                      onChange={(e) => handleInputChange(section.setter, section.grades, i, e.target.value)}
                      placeholder="0.0"
                    />
                  </div>
                ))}
              </div>
              <div className="card-footer">
                <div className="stat">
                  <span>Promedio</span>
                  <strong>{section.average.toFixed(2)}</strong>
                </div>
                <div className="stat">
                  <span>Aporte ({section.weightStr})</span>
                  <strong>{section.contribution.toFixed(2)}</strong>
                </div>
              </div>
            </div>
          ))}

          {/* Quizzes Section */}
          <div className="card pink">
            <div className="card-header">
              <h2>Quizzes & Tasks <span>(10%)</span></h2>
            </div>
            <div className="card-body">
              <div className="input-group">
                <label>Nota Promedio</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={quizzesTasks[0] === 0 ? '' : quizzesTasks[0]}
                  onChange={(e) => handleInputChange(setQuizzesTasks, quizzesTasks, 0, e.target.value)}
                  placeholder="0.0"
                />
              </div>
            </div>
            <div className="card-footer">
              <div className="stat">
                <span>Aporte (10%)</span>
                <strong>{quizzesContribution.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="final-score-card">
          <h2>Nota Final Estimada</h2>
          <div className="score-display">
            <span className="score">{finalGrade.toFixed(2)}</span>
            <span className="max-score">/ 5.0</span>
          </div>
          {finalGrade >= 3.0 ? (
            <p className="status success">¡Aprobando! 🎉</p>
          ) : (
            <p className="status warning">Necesitas mejorar 📉</p>
          )}
        </div>
      </main>
    </div>
  );
}
