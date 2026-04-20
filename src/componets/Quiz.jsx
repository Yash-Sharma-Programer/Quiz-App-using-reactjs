import React from 'react'
import { useState, useCallback } from 'react'
import Questions from '../questions'
import Answers from './Answers'
import QuestioTimer from './QuestioTimer'
const Quiz = () => {
    
    const [answerState, setAnswerState] = useState("")
    const [userAnswers, setUserAnswers] = useState([])
    const activeQuestionIndex = answerState === '' ? userAnswers.length : userAnswers.length - 1

    const quizIsComplete = activeQuestionIndex === Questions.length
    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
        setAnswerState("answerd")
        setUserAnswers((prevUserAnswers) => {
            return [...prevUserAnswers, selectedAnswer]
        })
        setTimeout(() => {
            if (selectedAnswer === Questions[activeQuestionIndex].answers[0]) {
                setAnswerState('correct')
            }
            else {
                setAnswerState("wrong")
            }
            setTimeout(() => {
                setAnswerState('')
            }, 2000)
        }, 1000);
    }, [activeQuestionIndex])

    const handleSkipAnswer = useCallback(() => handleSelectAnswer(null), [handleSelectAnswer])

    if (quizIsComplete) {
        return (<div id="summary"><img src="quiz-complete.png" alt="" /><h2>Quiz Completed!</h2></div>)
    }


 


    return (
        <div id='quiz'>
            <div id='question'>
                <QuestioTimer key={activeQuestionIndex} timeout={10000} onTimeout={handleSkipAnswer} />
                <h2>{Questions[activeQuestionIndex].text}</h2>
                <Answers answers={Questions[activeQuestionIndex].answers}
                key={Questions[activeQuestionIndex].text}
                selectedAnswer={userAnswers[userAnswers.length - 1]} answerState={answerState} onSelect={handleSelectAnswer} />
            </div>
        </div>

    )
}

export default Quiz
