import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Canvas } from 'fabric';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div style="display: flex; flex-direction: column; align-items: center; padding: 20px;">
      <h1>Fabric.js Load JSON</h1>
      <canvas #canvasEl width="600" height="400" style="border: 1px solid #999; box-shadow: 0 0 10px rgba(0,0,0,0.1);"></canvas>
    </div>
  `,
  styles: []
})
export class AppComponent implements AfterViewInit {
  title = 'load-json';

  @ViewChild('canvasEl') canvasEl!: ElementRef<HTMLCanvasElement>;
  private canvas!: Canvas;

  private readonly DUMMY_JSON = {
    version: "6.0.0",
    objects: [
      {
        type: "rect",
        version: "6.0.0",
        originX: "center",
        originY: "center",
        left: 150,
        top: 200,
        width: 150,
        height: 150,
        fill: "blue",
        stroke: "black",
        strokeWidth: 1,
        angle: 45,
        rx: 10,
        ry: 10
      },
      {
        type: "circle",
        version: "6.0.0",
        originX: "center",
        originY: "center",
        left: 450,
        top: 200,
        radius: 75,
        fill: "green",
        stroke: "black",
        strokeWidth: 1,
        opacity: 0.8
      },
      {
        type: "text",
        version: "6.0.0",
        originX: "center",
        originY: "center",
        left: 300,
        top: 50,
        text: "JSON Data",
        fontSize: 30,
        fontFamily: "Roboto",
        fill: "#333",
        fontWeight: "bold"
      }
    ]
  };

  async ngAfterViewInit() {
    this.canvas = new Canvas(this.canvasEl.nativeElement);

    try {
      console.log('Starting to load JSON...');
      await this.canvas.loadFromJSON(this.DUMMY_JSON);
      this.canvas.requestRenderAll();
      console.log(this.DUMMY_JSON);
      console.log('JSON Loaded Successfully');
    } catch (error) {
      console.error('Error loading JSON:', error);
    }
  }
}
