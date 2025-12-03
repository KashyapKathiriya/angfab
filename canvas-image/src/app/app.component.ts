import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Fabric v6: Modular imports
import { Canvas, Rect, Circle, FabricText } from 'fabric';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="container" style="padding: 20px; font-family: Inter, sans-serif;">
      <h2>Fabric.js v6: Canvas to Image</h2>

      <div style="margin-bottom: 15px; display: flex; gap: 10px;">
        <button (click)="exportImage('png')" class="btn-png">Download PNG</button>
        <button (click)="exportImage('jpeg')" class="btn-jpg">Download JPG</button>
      </div>

      <div style="border: 1px solid #ddd; display: inline-block; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <canvas #htmlCanvas width="600" height="400"></canvas>
      </div>
    </div>
  `,
  styles: [`
  .container {
    display: flex; flex-direction: column; align-items: center;
  }
    button { padding: 10px 20px; cursor: pointer; border: none; border-radius: 6px; font-weight: 600; }
    .btn-png { background-color: #3b82f6; color: white; }
    .btn-png:hover { background-color: #2563eb; }
    .btn-jpg { background-color: #64748b; color: white; }
    .btn-jpg:hover { background-color: #475569; }
  `],
})
export class AppComponent implements AfterViewInit, OnDestroy {
  title = 'canvas-image';

  @ViewChild('htmlCanvas') htmlCanvas!: ElementRef<HTMLCanvasElement>;
  private canvas!: Canvas;

  async ngAfterViewInit(): Promise<void> {
    this.canvas = new Canvas(this.htmlCanvas.nativeElement, {
      backgroundColor: '#f8fafc',
    });
    this.addObjects();
  }

  private addObjects(): void {
    const rect = new Rect({
      left: 50,
      top: 50,
      fill: 'red',
      width: 120,
      height: 120,
      rx: 10,
      ry: 10,
    });

    const circle = new Circle({
      left: 250,
      top: 100,
      radius: 60,
      fill: 'green',
      stroke: 'gray',
      strokeWidth: 1,
    });

    const text = new FabricText('Export', {
      left: 60,
      top: 300,
      fontSize: 28,
      fontFamily: 'Segoe UI',
      fill: '#1e293b',
      fontWeight: 'bold'
    });

    this.canvas.add(rect, circle, text);
    this.canvas.requestRenderAll();
  }

  exportImage(format: 'png' | 'jpeg'): void {
    if (!this.canvas) return;

    const dataURL = this.canvas.toDataURL({
      format: format,
      quality: 0.8,
      multiplier: 2,
      enableRetinaScaling: true
    });
    this.triggerDownload(dataURL, `export.${format}`);
  }

  private triggerDownload(url: string, name: string): void {
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  ngOnDestroy(): void {
    if (this.canvas) {
      this.canvas.dispose();
    }
  }
}
