'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  ChartConfiguration,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

export default function PerformanceChart() {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<ChartJS<'line', number[], string> | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    // Destroy existing chart instance if it exists
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    // Create gradient for the fill - use chart area dimensions
    const createGradient = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, chartRef.current?.height || 400);
      gradient.addColorStop(0, 'rgba(128, 37, 236, 0.2)');
      gradient.addColorStop(1, 'rgba(128, 37, 236, 0)');
      return gradient;
    };

    // Chart data matching Figma: starts at ~65%, rises to ~72% in Feb, dips to ~65% in Mar, 
    // rises to ~68% in Apr, increases to ~80% in May, peaks at ~88% in Jun, 
    // drops to ~62% in Aug, rises to ~95% in Sep
    const data = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Aug', 'Sep'],
      datasets: [
        {
          data: [65, 72, 65, 68, 80, 88, 62, 95],
          borderColor: '#8025EC', // Primary purple color
          backgroundColor: createGradient(),
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#3B82F6', // Blue point on hover
          pointHoverBorderColor: '#fff',
          pointHoverBorderWidth: 2,
        },
      ],
    };

    // Chart configuration
    const config: ChartConfiguration<'line', number[], string> = {
      type: 'line',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: '#fff',
            titleColor: '#8025EC',
            bodyColor: '#000000',
            borderColor: '#e5e7eb',
            borderWidth: 1,
            padding: 12,
            displayColors: false,
            callbacks: {
              label: function(context: any) {
                return context.parsed.y + '%';
              },
            },
          },
        },
        scales: {
          x: {
            grid: {
              display: true,
              color: '#E5E7EB',
              lineWidth: 1,
              drawOnChartArea: true,
              drawTicks: false,
            },
            border: {
              display: false,
            },
            ticks: {
              color: (context: any) => {
                // Highlight x-axis label when hovering
                if (hoveredIndex !== null && context.index === hoveredIndex) {
                  return '#8025EC';
                }
                return '#6B7280';
              },
              font: {
                size: 12,
              },
              padding: 8,
            },
          },
          y: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              color: '#6B7280',
              font: {
                size: 12,
              },
              padding: 8,
              callback: function(value: any) {
                return value + '%';
              },
            },
            grid: {
              display: true,
              color: '#E5E7EB',
              lineWidth: 1,
              drawOnChartArea: true,
              drawTicks: false,
            },
            border: {
              display: false,
            },
          },
        },
        interaction: {
          intersect: false,
          mode: 'index',
        },
        onHover: (event: any, activeElements: any[]) => {
          if (activeElements && activeElements.length > 0) {
            const index = activeElements[0].index;
            setHoveredIndex(index);
            // Update chart to reflect hover state
            if (chartInstanceRef.current) {
              chartInstanceRef.current.update('none');
            }
          } else {
            setHoveredIndex(null);
            if (chartInstanceRef.current) {
              chartInstanceRef.current.update('none');
            }
          }
        },
      },
    };

    // Create new chart instance
    if (chartRef.current) {
      chartInstanceRef.current = new ChartJS(chartRef.current, config);
    }

    // Cleanup function
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [hoveredIndex]);

  return (
    <div className="w-full  bg-white pt-6">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}