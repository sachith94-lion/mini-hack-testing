import { Component, DestroyRef, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from 'chart.js';

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

@Component({
  selector: 'app-category-chart',
  standalone: true,
  template: `
    <div class="w-full min-h-[220px] flex items-center justify-center">
      @if (hasData()) {
        <canvas #canvas class="max-h-56 w-full"></canvas>
      } @else {
        <p class="text-sm text-base-content/50 text-center py-8">No expense data this month yet.</p>
      }
    </div>
  `,
})
export class CategoryChartComponent {
  private readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  readonly labels = input.required<string[]>();
  readonly values = input.required<number[]>();

  private chart?: Chart;

  hasData(): boolean {
    const vals = this.values();
    return this.labels().length > 0 && vals.some((n) => n > 0);
  }

  constructor() {
    this.destroyRef.onDestroy(() => this.chart?.destroy());
    effect(() => {
      const labels = this.labels();
      const values = this.values();
      const el = this.canvasRef()?.nativeElement;
      this.chart?.destroy();
      this.chart = undefined;
      if (!el) return;
      if (!labels.length || !values.some((v) => v > 0)) return;
      this.chart = new Chart(el, {
        type: 'doughnut',
        data: {
          labels,
          datasets: [
            {
              data: values,
              backgroundColor: [
                '#10b981',
                '#34d399',
                '#6ee7b7',
                '#059669',
                '#047857',
                '#065f46',
                '#a7f3d0',
              ],
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#e5e7eb', boxWidth: 12 },
            },
          },
        },
      });
    });
  }
}
