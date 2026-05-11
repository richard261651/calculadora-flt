import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function GradeCalculator() {
  const [portfolioA, setPortfolioA] = useState([0, 0]);
  const [manualA, setManualA] = useState('');
  const [useManualA, setUseManualA] = useState(false);

  const [teachingPractice1, setTeachingPractice1] = useState([0, 0, 0]);
  const [manualTP1, setManualTP1] = useState('');
  const [useManualTP1, setUseManualTP1] = useState(false);

  const [portfolioB, setPortfolioB] = useState([0, 0, 0]);
  const [manualB, setManualB] = useState('');
  const [useManualB, setUseManualB] = useState(false);

  const [teachingPractice2, setTeachingPractice2] = useState([0, 0, 0, 0]);
  const [manualTP2, setManualTP2] = useState('');
  const [useManualTP2, setUseManualTP2] = useState(false);

  const [quizzesTasks, setQuizzesTasks] = useState([0]);
  
  const [isSaving, setIsSaving] = useState(false);
  const [shareLink, setShareLink] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('data');
    if (dataParam) {
      try {
        const decoded = JSON.parse(atob(dataParam));
        if (decoded.pA) setPortfolioA(decoded.pA);
        if (decoded.mA !== undefined) setManualA(decoded.mA);
        if (decoded.uA !== undefined) setUseManualA(decoded.uA);

        if (decoded.tp1) setTeachingPractice1(decoded.tp1);
        if (decoded.mTP1 !== undefined) setManualTP1(decoded.mTP1);
        if (decoded.uTP1 !== undefined) setUseManualTP1(decoded.uTP1);

        if (decoded.pB) setPortfolioB(decoded.pB);
        if (decoded.mB !== undefined) setManualB(decoded.mB);
        if (decoded.uB !== undefined) setUseManualB(decoded.uB);

        if (decoded.tp2) setTeachingPractice2(decoded.tp2);
        if (decoded.mTP2 !== undefined) setManualTP2(decoded.mTP2);
        if (decoded.uTP2 !== undefined) setUseManualTP2(decoded.uTP2);

        if (decoded.qt) setQuizzesTasks(decoded.qt);
      } catch (e) {
        console.error("Error parsing URL data", e);
      }
    }
  }, []);

  const handleShare = () => {
    setIsSaving(true);
    try {
      const payload = {
        pA: portfolioA, mA: manualA, uA: useManualA,
        tp1: teachingPractice1, mTP1: manualTP1, uTP1: useManualTP1,
        pB: portfolioB, mB: manualB, uB: useManualB,
        tp2: teachingPractice2, mTP2: manualTP2, uTP2: useManualTP2,
        qt: quizzesTasks
      };

      const encoded = btoa(JSON.stringify(payload));
      const link = `${window.location.origin}${window.location.pathname}?data=${encoded}`;
      setShareLink(link);
      navigator.clipboard.writeText(link);
      alert('¡Enlace generado y copiado al portapapeles!');
    } catch (err) {
      alert('Error al generar el enlace.');
    } finally {
      setIsSaving(false);
    }
  };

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

  const handleManualChange = (setter, value) => {
    let newValue = value === '' ? '' : parseFloat(value);
    if (newValue !== '' && !isNaN(newValue)) {
      if (newValue > 5) newValue = 5;
      if (newValue < 0) newValue = 0;
    }
    setter(newValue);
  };

  const avg = (arr, useManual, manualVal) => {
    if (useManual) {
      return typeof manualVal === 'number' && !isNaN(manualVal) ? manualVal : 0;
    }
    const validGrades = arr.map(v => typeof v === 'number' && !isNaN(v) ? v : 0);
    return validGrades.length > 0 ? validGrades.reduce((a, b) => a + b, 0) / validGrades.length : 0;
  };

  // Calculations
  const portfolioAAvg = avg(portfolioA, useManualA, manualA);
  const portfolioAContribution = portfolioAAvg * 0.15;

  const tp1Avg = avg(teachingPractice1, useManualTP1, manualTP1);
  const tp1Contribution = tp1Avg * 0.25;

  const portfolioBAvg = avg(portfolioB, useManualB, manualB);
  const portfolioBContribution = portfolioBAvg * 0.20;

  const tp2Avg = avg(teachingPractice2, useManualTP2, manualTP2);
  const tp2Contribution = tp2Avg * 0.30;

  const quizzesContribution = avg(quizzesTasks, false, 0) * 0.10;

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
      manual: manualA,
      setManual: setManualA,
      useManual: useManualA,
      setUseManual: setUseManualA,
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
      manual: manualTP1,
      setManual: setManualTP1,
      useManual: useManualTP1,
      setUseManual: setUseManualTP1,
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
      manual: manualB,
      setManual: setManualB,
      useManual: useManualB,
      setUseManual: setUseManualB,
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
      manual: manualTP2,
      setManual: setManualTP2,
      useManual: useManualTP2,
      setUseManual: setUseManualTP2,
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
                <label className="toggle-manual">
                  <input 
                    type="checkbox" 
                    checked={section.useManual} 
                    onChange={(e) => section.setUseManual(e.target.checked)}
                  />
                  Ingresar promedio directo
                </label>
              </div>
              <div className="card-body">
                {section.useManual ? (
                  <div className="input-group">
                    <label>Promedio Final del Corte</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={section.manual === '' ? '' : section.manual}
                      onChange={(e) => handleManualChange(section.setManual, e.target.value)}
                      placeholder="0.0"
                    />
                  </div>
                ) : (
                  section.labels.map((label, i) => (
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
                  ))
                )}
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
          <div className="share-section">
            <button className="share-btn" onClick={handleShare} disabled={isSaving}>
              {isSaving ? 'Guardando...' : 'Guardar y Compartir Enlace'}
            </button>
            {shareLink && (
              <p className="share-link-text">Enlace generado y copiado (pégalo para compartir)</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
