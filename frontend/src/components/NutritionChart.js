import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function NutritionChart({ calories, protein = 20, carbs = 35, fat = 12 }) {
  const data = {
    labels: ['Калории (kcal)', 'Протеини (g)', 'Јаглехидрати (g)', 'Масти (g)'],
    datasets: [
      {
        label: 'Нутритивна вредност',
        data: [calories || 300, protein, carbs, fat],
        backgroundColor: ['#28a745', '#17a2b8', '#ffc107', '#dc3545']
      }
    ]
  };

  return <Bar data={data} options={{ responsive: true, plugins: { legend: { display: false } } }} />;
}