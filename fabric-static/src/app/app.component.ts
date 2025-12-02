import { Component, AfterViewInit, ViewChild, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="canvas-container">
      <h2>Fabric.js v6 StaticCanvas</h2>
      <p>Server-Side Rendering Safe</p>
      
      <canvas #myCanvas width="500" height="400"></canvas>
      
      <div class="controls">
        <button (click)="addRandomShape()">Add Shape</button>
      </div>
    </div>
  `,
  styles: [`
    :host { font-family: sans-serif; display: block; padding: 2rem; }
    .canvas-container { display: flex; flex-direction: column; align-items: center; gap: 1rem; }
    canvas { border: 2px dashed #666; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    button { padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
    button:hover { background: #0056b3; }
  `]
})
export class AppComponent implements AfterViewInit {
  @ViewChild('myCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  
  private platformId = inject(PLATFORM_ID);
  
  // 'canvas' holds the instance of StaticCanvas
  private canvas!: any; 
  // 'fabric' holds the entire loaded module (imports)
  private fabric!: any; 

  async ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      // 1. Dynamic Import for v6
      // In v6, this returns a Module Namespace Object containing all named exports (StaticCanvas, Rect, etc.)
      this.fabric = await import('fabric');

      // 2. Initialize
      this.initCanvas();
    }
  }

  initCanvas() {
    // In v6, we access classes directly from the imported module namespace
    this.canvas = new this.fabric.StaticCanvas(this.canvasRef.nativeElement, {
      backgroundColor: '#f5f5f5',
      renderOnAddRemove: true
    });

    // Create a Rectangle
    const rect = new this.fabric.Rect({
      left: 50, 
      top: 50, 
      fill: 'red', 
      width: 100, 
      height: 100, 
      angle: 15
    });

    // Create a Text object (Fixing the previous error where 'text' was missing)
    const text = new this.fabric.Text('Fabric v6', {
      left: 200, 
      top: 50, 
      fontSize: 24, 
      fontFamily: 'Arial', 
      fill: '#333'
    });

    // Add objects to canvas
    this.canvas.add(rect, text);
  }

  addRandomShape() {
    // Guard clause: Ensure fabric is loaded
    if (!this.canvas || !this.fabric) return;

    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    // Create Circle using the loaded library reference
    const circle = new this.fabric.Circle({
      radius: 30,
      fill: randomColor,
      left: Math.random() * 400,
      top: Math.random() * 300
    });

    this.canvas.add(circle);
    // In v6 renderOnAddRemove is true by default, but if you disabled it:
    // this.canvas.requestRenderAll(); 
  }
}