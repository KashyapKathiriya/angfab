import { Component, AfterViewInit, ViewChild, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common'; // 1. Import this
import { Canvas, CanvasOptions, Rect, runningAnimations } from 'fabric';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div style="padding: 20px; text-align: center; display: flex; flex-direction: column; align-items: center">
      <h1>CanvasOptions Example</h1>
      <canvas #canvasEl width="600" height="400" style="border: 1px solid #ccc"></canvas>
    </div>
  `,
  styles: ''
})
export class AppComponent implements AfterViewInit {
  title = 'fabric-interfaces';

  @ViewChild('canvasEl') canvasRef!: ElementRef<HTMLCanvasElement>;
  canvas!: Canvas;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      
      const canvasSettings: Partial<CanvasOptions> = {
        backgroundColor: '#f3f3f3',
        selection: true,
        selectionColor: 'rgba(0,0,255,0.1)',
        selectionBorderColor: 'blue',
        preserveObjectStacking: true,
        hoverCursor: 'pointer',
      };

      this.canvas = new Canvas(this.canvasRef.nativeElement, canvasSettings);

      const rect = new Rect({ 
        left: 100, top: 100, width: 100, height: 100, fill: 'red' 
      });
      this.canvas.add(rect);

      console.log('Canvas initialized successfully in Browser');
      console.log('Active animations:', runningAnimations.length);
    }
  }
}