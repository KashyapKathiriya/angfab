import { Component } from '@angular/core';
import { config, Rect, Canvas, FabricObject, Circle } from 'fabric';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `<div class="box">
    <canvas id="c" width="700" height="500" style="border:1px solid #ccc"></canvas>
  </div>`,
  styles: `.box {
    display: flex;
    justify-content: center;
    padding-top: 30px;
  }`
})
export class AppComponent {
  title = 'config-cache';
  canvas!: Canvas;

  ngOnInit() {
    this.configureFabricDefaults()
    this.initCanvas();
  }

  private configureFabricDefaults(): void {
    config.textureSize = 4096;

    FabricObject.ownDefaults.objectCaching = false;
    FabricObject.ownDefaults.transparentCorners = true;
    FabricObject.ownDefaults.cornerColor = '#2196F3';
    FabricObject.ownDefaults.cornerStyle = 'rect';
    FabricObject.ownDefaults.borderColor = '#2196F3';

    Rect.ownDefaults.fill = '#ffd0fbff';
    Rect.ownDefaults.strokeWidth = 1;
    Rect.ownDefaults.stroke = 'black';
    Rect.ownDefaults.width = 100;
    Rect.ownDefaults.height = 100;
    Rect.ownDefaults.padding = 10;

    Circle.ownDefaults.fill = '#219043';
    Circle.ownDefaults.radius = 50;
    Circle.ownDefaults.width = 100;
    Circle.ownDefaults.height = 100;
  }

  private initCanvas() {
    this.canvas = new Canvas('c');

    const rect = new Rect({
      top: 50,
      left: 50
    });

    const circle = new Circle({
      top: 200,
      left: 200,
    })

    this.canvas.add(rect, circle);
  }
}
