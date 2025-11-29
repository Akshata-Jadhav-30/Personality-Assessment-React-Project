import React, { useState } from 'react'
import ResultPage from './ResultPage'
import "./Style.scss"

const Questions = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selectOption, setSelectOption] = useState(null)
    const [selectScore, setSelectScore] = useState([])
    const [quizComplete ,setQuizComplete] = useState(false)
    
    const questions = [
        {
          question: "How do you handle stress?",
          options: [
            { text: "Exercise or meditate", score: 10 },
            { text: "Talk to someone", score: 7 },
            { text: "Ignore it", score: 4 },
            { text: "Get angry", score: 2 }
          ]
        },
        {
          question: "How do you approach a new project?",
          options: [
            { text: "Plan everything first", score: 10 },
            { text: "Jump in and learn along the way", score: 7 },
            { text: "Wait for instructions", score: 4 },
            { text: "Avoid it if possible", score: 2 }
          ]
        },
        {
          question: "What describes your social behavior best?",
          options: [
            { text: "Outgoing and friendly", score: 10},
            { text: "Polite but reserved", score: 7 },
            { text: "Quiet and avoidant", score: 4 },
            { text: "Prefer complete solitude", score: 2 }
          ]
        },
        {
          question: "How do you make decisions?",
          options: [
            { text: "Logically and analytically", score: 10 },
            { text: "By considering feelings", score: 7 },
            { text: "On impulse", score: 4 },
            { text: "Avoid deciding", score: 2 }
          ]
        },
        {
          question: "How do you spend your weekends?",
          options: [
            { text: "Exploring or learning", score: 10 },
            { text: "Relaxing with family/friends", score: 7 },
            { text: "Watching TV alone", score: 4 },
            { text: "Sleeping most of the time", score: 2 }
          ]
        }
      ];

      const handleNext = () =>{
        // if option not selected by user
        if(selectOption == null){
            alert('Please select option')
        }
        // set radio null
          setSelectOption(null)
        //   Score
        const score = questions[currentIndex].options[selectOption].score
          setSelectScore([...selectScore,score])
        //next Question
        if(currentIndex < questions.length -1){
            setCurrentIndex(currentIndex + 1);
            
        }else{
           setQuizComplete(true)
        }
       
      }
       // after complete Quiz
       if(quizComplete){
        return <ResultPage selectScore={selectScore} />
    }
   
      console.log(selectScore)
  return (
    <div>
        <h4 className='questions pt-2'>{questions[currentIndex].question}</h4>
        {questions[currentIndex].options.map((ans,id) =>(
            <div key={id} className='radio-button border border-1 rounded p-2 m-4'>
                 <input type='radio' id={id} 
                 className='input-radio' 
                 value={id}
                 checked={selectOption === id}
                 onChange={()=>setSelectOption(id)}

                />
                 <label className='radio-button-label' htmlFor={id}>{ans.text}</label>
            </div>
        ))}
   <div className='d-flex align-items-center justify-content-center'>
        <button onClick={handleNext} className='next-button'>Next</button>
        </div>
    </div>
  )
}

export default Questions