"use client";

import React, { useState, useEffect } from "react";
import { localeTh, Step, QuizQuestion } from "../locales/th";
import { Illustration } from "../components/Illustrations";
import { IconArrowLeft, IconCheck, IconX, IconRefresh, IconArrowRight, IconBallTennis, IconAlertCircle } from "@tabler/icons-react";

export default function Home() {
  const { common, steps, quiz } = localeTh;

  // State
  const [mode, setMode] = useState<"welcome" | "tour" | "quiz" | "result" | "ready">("welcome");
  const [tourStep, setTourStep] = useState(0);
  const [quizStep, setQuizStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<(number | null)[]>(Array(5).fill(null));
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [animationClass, setAnimationClass] = useState("slide-in-right");

  // Reset animations when steps change
  const triggerAnimation = (dir: "left" | "right") => {
    setAnimationClass("");
    setTimeout(() => {
      setAnimationClass(dir === "right" ? "slide-in-right" : "slide-in-left");
    }, 10);
  };

  // Navigations
  const handleNextTour = () => {
    if (tourStep < steps.length - 1) {
      setTourStep(prev => prev + 1);
      triggerAnimation("right");
    } else {
      // Start Quiz
      setMode("quiz");
      setQuizStep(0);
      setQuizAnswers(Array(5).fill(null));
      setSelectedAnswer(null);
      setQuizSubmitted(false);
      setScore(0);
      triggerAnimation("right");
    }
  };

  const handleBackTour = () => {
    if (tourStep > 0) {
      setTourStep(prev => prev - 1);
      triggerAnimation("left");
    } else {
      setMode("welcome");
      triggerAnimation("left");
    }
  };

  const handleSelectAnswer = (optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswer(optionIdx);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || quizSubmitted) return;

    const currentQuestion = quiz[quizStep];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    // Save answer
    const newAnswers = [...quizAnswers];
    newAnswers[quizStep] = selectedAnswer;
    setQuizAnswers(newAnswers);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setQuizSubmitted(true);
  };

  const handleNextQuiz = () => {
    if (quizStep < quiz.length - 1) {
      setQuizStep(prev => prev + 1);
      setSelectedAnswer(null);
      setQuizSubmitted(false);
      triggerAnimation("right");
    } else {
      // Show results
      setMode("result");
      triggerAnimation("right");
    }
  };

  const handleRestart = () => {
    setMode("welcome");
    setTourStep(0);
    setQuizStep(0);
    setQuizAnswers(Array(5).fill(null));
    setSelectedAnswer(null);
    setQuizSubmitted(false);
    setScore(0);
    triggerAnimation("right");
  };

  const handleGoToReady = () => {
    setMode("ready");
    triggerAnimation("right");
  };

  return (
    <main className="app-card">
      {/* WELCOME SCREEN */}
      {mode === "welcome" && (
        <div className={animationClass} style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", fontWeight: "bold", color: "#a3e635", letterSpacing: "1.5px", background: "rgba(163,230,53,0.1)", padding: "4px 8px", borderRadius: "10px" }}>
              EASY PICKLEBALL
            </span>
            <span style={{ fontSize: "14px", fontWeight: "bold", color: "#64748b" }}>{common.language}</span>
          </div>

          <div style={{ textAlign: "center", margin: "24px 0" }}>
            <div style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", width: "70px", height: "70px", borderRadius: "50%", background: "rgba(163, 230, 53, 0.15)", marginBottom: "16px" }}>
              <IconBallTennis size={40} color="#a3e635" />
            </div>
            <h1 style={{ fontSize: "28px", fontWeight: "bold", margin: "0 0 12px 0", color: "#f8fafc", lineHeight: "1.2" }}>
              หัดเล่นพิกเกิลบอล<br />ใน 10 ขั้นตอน
            </h1>
            <p style={{ fontSize: "15px", color: "#94a3b8", lineHeight: "1.5", margin: 0, padding: "0 10px" }}>
              คู่มือแนะนำกติกาพื้นฐานแบบเข้าใจง่ายสำหรับมือใหม่ เรียนรู้สนาม การเสิร์ฟ กฎเหล็ก และทดสอบความเข้าใจเพื่อพร้อมลงสนามจริง
            </p>
          </div>

          <Illustration type="welcome" />

          <button
            onClick={() => {
              setMode("tour");
              setTourStep(0);
              triggerAnimation("right");
            }}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "16px",
              background: "#a3e635",
              color: "#0f172a",
              border: "none",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(163, 230, 53, 0.3)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              transition: "transform 0.2s"
            }}
          >
            {common.getStarted} <IconArrowRight size={18} />
          </button>
        </div>
      )}

      {/* TOUR SLIDES */}
      {mode === "tour" && (
        <div className={animationClass} style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", flex: 1 }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ fontSize: "12px", fontWeight: "bold", color: "#a3e635", letterSpacing: "1.5px", background: "rgba(163,230,53,0.1)", padding: "4px 8px", borderRadius: "10px" }}>
              EASY PICKLEBALL
            </span>
            <span style={{ fontSize: "14px", fontWeight: "bold", color: "#64748b" }}>
              ขั้นตอน {steps[tourStep].id} จาก {steps.length}
            </span>
          </div>

          {/* Step Progress Line */}
          <div style={{ width: "100%", height: "4px", background: "rgba(255,255,255,0.05)", borderRadius: "2px", overflow: "hidden", marginBottom: "16px" }}>
            <div style={{ width: `${((tourStep + 1) / steps.length) * 100}%`, height: "100%", background: "#a3e635", transition: "width 0.3s" }} />
          </div>

          {/* Illustration Container */}
          <Illustration type={steps[tourStep].illustrationType} />

          {/* Content Description */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", margin: "16px 0" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "bold", margin: "0 0 4px 0", color: "#f8fafc" }}>
              {steps[tourStep].title}
            </h2>
            <h3 style={{ fontSize: "14px", fontWeight: "500", margin: "0 0 12px 0", color: "#a3e635" }}>
              {steps[tourStep].subtitle}
            </h3>
            <p style={{ fontSize: "14.5px", color: "#94a3b8", lineHeight: "1.6", margin: 0 }}>
              {steps[tourStep].description}
            </p>
          </div>

          {/* Bottom Bar: Pagination Dots and Action Button */}
          <div style={{ marginTop: "16px" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginBottom: "18px" }}>
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    width: idx === tourStep ? "18px" : "6px",
                    height: "6px",
                    borderRadius: "3px",
                    background: idx === tourStep ? "#a3e635" : "rgba(255, 255, 255, 0.2)",
                    transition: "width 0.2s, background 0.2s"
                  }}
                />
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={handleBackTour}
                style={{
                  flex: 1,
                  padding: "16px",
                  borderRadius: "16px",
                  background: "transparent",
                  color: "#a3e635",
                  border: "2px solid #a3e635",
                  fontWeight: "bold",
                  fontSize: "16px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                <IconArrowLeft size={18} /> {common.back}
              </button>
              <button
                onClick={handleNextTour}
                style={{
                  flex: 1,
                  padding: "16px",
                  borderRadius: "16px",
                  background: "#a3e635",
                  color: "#0f172a",
                  border: "none",
                  fontWeight: "bold",
                  fontSize: "16px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 4px 12px rgba(163, 230, 53, 0.2)"
                }}
              >
                {tourStep === steps.length - 1 ? common.finish : common.next} <IconArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUIZ SLIDES */}
      {mode === "quiz" && (
        <div className={animationClass} style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", flex: 1 }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ fontSize: "12px", fontWeight: "bold", color: "#facc15", letterSpacing: "1px", background: "rgba(250,204,21,0.1)", padding: "4px 8px", borderRadius: "10px" }}>
              QUIZ TIME
            </span>
            <span style={{ fontSize: "14px", fontWeight: "bold", color: "#64748b" }}>
              คำถามที่ {quizStep + 1} จาก {quiz.length}
            </span>
          </div>

          <div style={{ width: "100%", height: "4px", background: "rgba(255,255,255,0.05)", borderRadius: "2px", overflow: "hidden", marginBottom: "16px" }}>
            <div style={{ width: `${((quizStep + 1) / quiz.length) * 100}%`, height: "100%", background: "#facc15", transition: "width 0.3s" }} />
          </div>

          {/* Question Text */}
          <div style={{ margin: "8px 0 16px 0" }}>
            <h3 style={{ fontSize: "17px", fontWeight: "bold", color: "#f8fafc", lineHeight: "1.4" }}>
              {quiz[quizStep].question}
            </h3>
          </div>

          {/* Options Stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1, justifyContent: "center" }}>
            {quiz[quizStep].options.map((opt, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrectAnswer = quiz[quizStep].correctAnswer === idx;
              
              let optionBg = "rgba(255,255,255,0.03)";
              let optionBorder = "1px solid rgba(255,255,255,0.08)";
              let optionColor = "#cbd5e1";

              if (quizSubmitted) {
                if (isCorrectAnswer) {
                  optionBg = "rgba(34, 197, 94, 0.15)";
                  optionBorder = "2px solid #22c55e";
                  optionColor = "#4ade80";
                } else if (isSelected) {
                  optionBg = "rgba(239, 68, 68, 0.15)";
                  optionBorder = "2px solid #ef4444";
                  optionColor = "#f87171";
                }
              } else if (isSelected) {
                optionBg = "rgba(250, 204, 21, 0.1)";
                optionBorder = "2px solid #facc15";
                optionColor = "#facc15";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectAnswer(idx)}
                  disabled={quizSubmitted}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: optionBg,
                    border: optionBorder,
                    color: optionColor,
                    textAlign: "left",
                    fontSize: "14px",
                    fontWeight: isSelected || (quizSubmitted && isCorrectAnswer) ? "600" : "400",
                    cursor: quizSubmitted ? "default" : "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px"
                  }}
                >
                  <span style={{ flex: 1 }}>{opt}</span>
                  {quizSubmitted && isCorrectAnswer && <IconCheck size={18} stroke={3} color="#22c55e" />}
                  {quizSubmitted && isSelected && !isCorrectAnswer && <IconX size={18} stroke={3} color="#ef4444" />}
                </button>
              );
            })}
          </div>

          {/* Explanation if submitted */}
          {quizSubmitted && (
            <div style={{
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "14px",
              padding: "12px 16px",
              margin: "12px 0",
              borderLeft: "4px solid #facc15",
              display: "flex",
              gap: "8px",
              alignItems: "flex-start"
            }}>
              <IconAlertCircle size={18} color="#facc15" style={{ flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "12.5px", color: "#94a3b8", lineHeight: "1.5" }}>
                <strong style={{ color: "#facc15" }}>อธิบายเพิ่มเติม:</strong> {quiz[quizStep].explanation}
              </div>
            </div>
          )}

          {/* Bottom Button */}
          <div style={{ marginTop: "12px" }}>
            {!quizSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "16px",
                  background: selectedAnswer === null ? "#334155" : "#facc15",
                  color: selectedAnswer === null ? "#64748b" : "#0f172a",
                  border: "none",
                  fontWeight: "bold",
                  fontSize: "16px",
                  cursor: selectedAnswer === null ? "default" : "pointer",
                }}
              >
                {common.quizSubmit}
              </button>
            ) : (
              <button
                onClick={handleNextQuiz}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "16px",
                  background: "#facc15",
                  color: "#0f172a",
                  border: "none",
                  fontWeight: "bold",
                  fontSize: "16px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                {quizStep === quiz.length - 1 ? common.quizFinish : common.quizNext} <IconArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* QUIZ RESULT SCREEN */}
      {mode === "result" && (
        <div className={animationClass} style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", flex: 1 }}>
          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: "12px", fontWeight: "bold", color: "#a3e635", letterSpacing: "1.5px", background: "rgba(163,230,53,0.1)", padding: "4px 8px", borderRadius: "10px" }}>
              RESULT
            </span>
          </div>

          <div style={{ textAlign: "center", margin: "20px 0" }}>
            <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#f8fafc", margin: "0 0 4px 0" }}>
              {common.quizTitle}
            </h2>
            <p style={{ fontSize: "14px", color: "#94a3b8", margin: 0 }}>
              {common.quizScore}
            </p>
            
            {/* Circular score style representation */}
            <div style={{ display: "flex", justifyContent: "center", margin: "24px 0" }}>
              <div style={{
                width: "140px",
                height: "140px",
                borderRadius: "50%",
                border: "6px solid #1e293b",
                borderTopColor: score >= 4 ? "#a3e635" : score >= 3 ? "#facc15" : "#ef4444",
                borderRightColor: score >= 5 ? "#a3e635" : score >= 3 ? "#facc15" : "#1e293b",
                borderBottomColor: score >= 5 ? "#a3e635" : "#1e293b",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                background: "rgba(255, 255, 255, 0.01)"
              }}>
                <span style={{ fontSize: "40px", fontWeight: "bold", color: "#f8fafc", lineHeight: "1" }}>{score}</span>
                <span style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>/ 5 คะแนน</span>
              </div>
            </div>

            <p style={{
              fontSize: "15px",
              fontWeight: "600",
              color: score >= 4 ? "#a3e635" : score >= 3 ? "#facc15" : "#f87171",
              lineHeight: "1.5",
              padding: "0 10px",
              margin: 0
            }}>
              {score === 5 && common.quizPerfect}
              {(score === 4 || score === 3) && common.quizGood}
              {score < 3 && common.quizTryAgain}
            </p>
          </div>

          <Illustration type="quiz" />

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {score >= 3 ? (
              <button
                onClick={handleGoToReady}
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "16px",
                  background: "#a3e635",
                  color: "#0f172a",
                  border: "none",
                  fontWeight: "bold",
                  fontSize: "16px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 4px 14px rgba(163, 230, 53, 0.3)"
                }}
              >
                {common.goToCourt} <IconArrowRight size={18} />
              </button>
            ) : null}

            <button
              onClick={handleRestart}
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "16px",
                background: "transparent",
                color: "#a3e635",
                border: "2px solid #a3e635",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px"
              }}
            >
              <IconRefresh size={18} /> {common.restart}
            </button>
          </div>
        </div>
      )}

      {/* READY SCREEN (CONGRATS) */}
      {mode === "ready" && (
        <div className={animationClass} style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", fontWeight: "bold", color: "#a3e635", letterSpacing: "1.5px", background: "rgba(163,230,53,0.1)", padding: "4px 8px", borderRadius: "10px" }}>
              CONGRATULATIONS
            </span>
          </div>

          <div style={{ textAlign: "center", margin: "20px 0" }}>
            <h2 style={{ fontSize: "26px", fontWeight: "bold", color: "#f8fafc", margin: "0 0 10px 0", lineHeight: "1.3" }}>
              ยินดีด้วยครับ!<br />คุณพร้อมลงสนามแล้ว ⚡
            </h2>
            <p style={{ fontSize: "14px", color: "#94a3b8", lineHeight: "1.6", margin: 0, padding: "0 10px" }}>
              ตอนนี้คุณเข้าใจหลักการพื้นฐาน การเสิร์ฟ กฎการเด้งสองครั้ง เขต Kitchen และการนับแต้มแล้ว ขอให้สนุกสนานกับการเล่นพิกเกิลบอลนะ!
            </p>
          </div>

          <Illustration type="ready" />

          {/* Extra Resources Link */}
          <div style={{
            background: "rgba(255, 255, 255, 0.02)",
            borderRadius: "16px",
            padding: "16px",
            border: "1px solid rgba(255, 255, 255, 0.05)",
            marginBottom: "20px"
          }}>
            <h4 style={{ fontSize: "14px", fontWeight: "bold", color: "#f8fafc", margin: "0 0 8px 0" }}>แหล่งข้อมูลเพิ่มเติม:</h4>
            <ul style={{ paddingLeft: "20px", margin: 0, fontSize: "13px", color: "#94a3b8", lineHeight: "1.6" }}>
              <li style={{ marginBottom: "6px" }}>
                ค้นหาอุปกรณ์พิกเกิลบอลคุณภาพได้ที่:{" "}
                <a href="https://pickleballth.com" target="_blank" rel="noopener noreferrer" style={{ color: "#a3e635", textDecoration: "underline", fontWeight: "600" }}>
                  PickleballTH.com
                </a>
              </li>
              <li>ติดตามข่าวสารและหาเพื่อนเล่นได้ที่กลุ่มคอมมูนิตี้ในไทย</li>
            </ul>
          </div>

          <button
            onClick={handleRestart}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "16px",
              background: "#a3e635",
              color: "#0f172a",
              border: "none",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 14px rgba(163, 230, 53, 0.3)"
            }}
          >
            <IconRefresh size={18} /> {common.restart}
          </button>
        </div>
      )}
    </main>
  );
}
