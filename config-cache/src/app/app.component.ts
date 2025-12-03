import { Component } from '@angular/core';
import { config, Rect, Canvas, FabricObject, Circle, ActiveSelection, Control, util } from 'fabric';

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
    this.configureFabricDefaults();
    this.configureCustomControls(); // <--- New Setup for Controls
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

  private configureCustomControls(): void {
    const cloneControl = new Control({
      x: 0.5,
      y: -0.5,
      offsetY: -20,
      offsetX: 20,
      cursorStyle: 'pointer',
      mouseUpHandler: (eventData, transform) => {
        this.handleCloneClick(transform.target);
        return true;
      },
      render: this.renderCloneIcon,
      withConnection: true,
      actionName: 'clone',
    });
    if (FabricObject.ownDefaults.controls) {
      FabricObject.ownDefaults.controls['cloneIcon'] = cloneControl;
    } else {
      FabricObject.ownDefaults.controls = {
        cloneIcon: cloneControl
      };
    }
  }

  private renderCloneIcon(ctx: CanvasRenderingContext2D, left: number, top: number, styleOverride: any, fabricObject: FabricObject) {
    const size = 18;
    ctx.save();
    ctx.translate(left, top);
    ctx.rotate(util.degreesToRadians(fabricObject.angle));

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.rect(-size / 2, -size / 2, size, size);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1.5;
    ctx.beginPath();

    const armLength = 5;

    ctx.moveTo(-armLength, 0);
    ctx.lineTo(armLength, 0);

    ctx.moveTo(0, -armLength);
    ctx.lineTo(0, armLength);

    ctx.stroke();
    ctx.restore();
  }

  private async handleCloneClick(target: FabricObject) {
    if (!target) return;
    const cloned = await target.clone();
    this.canvas.discardActiveObject();

    cloned.set({
      left: cloned.left + 20,
      top: cloned.top + 20,
      evented: true,
    });

    if (cloned instanceof ActiveSelection) {
      cloned.canvas = this.canvas;
      cloned.forEachObject((obj) => {
        this.canvas.add(obj);
      });
      cloned.setCoords();
    } else {
      this.canvas.add(cloned);
    }

    // 5. Update Selection and Render
    this.canvas.setActiveObject(cloned);
    this.canvas.requestRenderAll();
  }

  private async initCanvas() {
    this.canvas = new Canvas('c');

    const rect = new Rect({
      top: 50,
      left: 50
    });

    const circle = new Circle({
      top: 250,
      left: 250,
    })

    this.canvas.add(rect, circle);

    console.log("Here's the object: ", rect.toObject())
    const rectJSON = JSON.stringify(rect.toObject());
    localStorage.setItem('rectangle', rectJSON);
    console.log("rectangle => localStorage");

    const storedJSON = localStorage.getItem('rectangle');

    if (storedJSON) {
      const rectData = JSON.parse(storedJSON);
      rectData.top += 100;
      rectData.left += 100;
      rectData.fill = 'orange';

      const newRect = await (Rect as any).fromObject(rectData);

      this.canvas.add(newRect);
      this.canvas.requestRenderAll();

      console.log('New rectangle loaded from JSON')
    }
  }
}
