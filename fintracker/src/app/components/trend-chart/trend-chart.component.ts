import { Component, DestroyRef, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler
);

@Component({
  selector: 'app-trend-chart',
  standalone: true,
  template: `
    <div class="w-full min-h-[200px]">
      @if (labels().length) {
        <canvas #canvas class="w-full max-h-48"></canvas>
      } @else {
        <p class="text-sm text-base-content/50 py-6 text-center">Not enough history yet.</p>
      }
    </div>
  `,
})
export class TrendChartComponent {
  private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  readonly labels = input.required<string[]>();
  readonly values = input.required<number[]>();

  private chart?: Chart;

  constructor() {
    this.destroyRef.onDestroy(() => this.chart?.destroy());
    effect(() => {
      const labels = this.labels();
      const values = this.values();
      const el = this.canvasRef()?.nativeElement;
      this.chart?.destroy();
      this.chart = undefined;
      if (!el || !labels.length) return;
      this.chart = new Chart(el, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: 'Expenses',
              data: values,
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              fill: true,
              tension: 0.35,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              ticks: { color: '#9ca3af', maxRotation: 45 },
              grid: { color: 'rgba(255,255,255,0.06)' },
            },
            y: {
              beginAtZero: true,
              ticks: { color: '#9ca3af' },
              grid: { color: 'rgba(255,255,255,0.06)' },
            },
          },
          plugins: {
            legend: { display: false },
          },
        },
      });
    });
  }
}
