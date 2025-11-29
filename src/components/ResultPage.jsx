import React from 'react'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
  } from 'chart.js';
  import { Bar } from 'react-chartjs-2';
  import "./Style.scss"

  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
  )
const ResultPage = ({selectScore}) => {
    const totalScore = selectScore.reduce((acc, crr)=> acc+crr ,0)
    const maxScore = selectScore.length * 10;
    const labels = [
        'Stress Handling',
        'Project Approach',
        'Social Behavior',
        'Decision Making',
        'Weekend Activity',
      ]
      const colors = ['#690B22', '#EB5B00', '#143D60', '#9C27B0', '#FFA725'];

      const data = {
        labels,
        datasets: [
          {
            label: 'Score',
            data: selectScore,
            backgroundColor: colors,
            barThickness: 30,
          },
        ],
      };
    
      const options = {
        indexAxis: 'y', 
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: 'Scores per Category',
            font: { size: 18 },
          },
        },
        layout: {
          padding: {
            left: 20,
            right: 20,
            top: 10,
            bottom: 10,
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            max: 10,
          },
          y: {
            ticks: {
              autoSkip: false,
              font: {
                size: 12,
              },
            },
          },
        },
      };
    
    return (
    <div className='w-100 d-flex flex-column justify-content-cente align-items-center'>    
        <h4 className='pt-2 pb-4'>Total Score :{totalScore}/{maxScore}</h4>
        <div className='chart-container'>
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}

export default ResultPage