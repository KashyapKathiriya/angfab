import { Component, AfterViewInit, ElementRef, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Canvas, Rect, Text, Group, FabricImage, Polyline, filters, IText, Circle, Path, Shadow, Gradient, Control, PencilBrush, CircleBrush, SprayBrush, TPointerEventInfo, FabricObject, config } from 'fabric';
import { controlsUtils } from 'fabric';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="text-align: center; margin-top: 20px;">
      <div style="margin-bottom: 10px; padding: 10px; background: #f0f0f0; display: inline-block; border-radius: 8px;">
        <button (click)="toggleDrawingMode()" [style.background]="isDrawingMode ? 'lightgreen' : ''">
          Drawing Mode: {{ isDrawingMode ? 'ON' : 'OFF' }}
        </button>
        <span *ngIf="isDrawingMode" style="margin-left: 15px;">
          <button (click)="setBrush('Pencil')">Pencil</button>
          <button (click)="setBrush('Spray')">Spray</button>
          <button (click)="setBrush('Circle')">Circle</button>
          <button (click)="setBrush('Eraser')" style="font-weight: bold; color: #d32f2f;">Eraser</button>

          <input *ngIf="currentBrushType !== 'Eraser'" type="color" (change)="changeBrushColor($event)" value="#000000">
        </span>
      </div>

      <br>

      <div style="border: 1px solid #ccc; display: inline-block; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
        <canvas #myCanvas width="800" height="500"></canvas>
      </div>
      <p><i>Select the "Hello World" group to see the Custom Controls (Blue 'C' and Red 'X')</i></p>
    </div>
  `,
  styles: [`
    button { margin: 0 5px; padding: 5px 10px; cursor: pointer; }
  `]
})
export class AppComponent implements AfterViewInit {
  @ViewChild('myCanvas') canvasRef!: ElementRef;
  private canvas!: Canvas;
  public isDrawingMode = false;
  public currentBrushType = 'Pencil'; // Track current brush

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initFabric();
      this.addAdvancedFeatures();
      this.addImage();
      this.addSecondImage();
      console.log(config.textureSize)
    }
  }

  initFabric() {
    // UPDATED: Added backgroundColor: 'white' so the eraser blends in
    this.canvas = new Canvas(this.canvasRef.nativeElement, {
      backgroundColor: 'pink'
    });

    this.canvas.on('selection:created', (e) => {
      console.log('Object selected! ', e.selected);
    })

    this.canvas.on('selection:updated', (e) => {
      console.log('Object updated!', e.selected)
    })

    this.canvas.on('selection:cleared', (e) => {
      console.log('Object cleared!')
    })

    this.canvas.on('mouse:down', (options: TPointerEventInfo) => {

      console.log('Canvas Coords:', options.scenePoint);
      console.log('Screen Coords:', options.viewportPoint);

      if (options.target) {
        console.log('Hit object type:', options.target.type);
      }
    });

    const rect = new Rect({
      width: 250, height: 120, fill: '#6200ea', rx: 10, ry: 10,
      originX: 'center', originY: 'center'
    });

    const polyline = new Polyline([
      { x: 10, y: 10 }, { x: 50, y: 30 }, { x: 40, y: 70 },
      { x: 60, y: 50 }, { x: 100, y: 150 }, { x: 40, y: 100 }
    ], {
      stroke: 'red', fill: 'green', left: 0, top: 0
    });

    const text = new IText('Hello World', {
      fontSize: 30, fill: '#ffffffff', fontFamily: 'Roboto', textAlign: 'center',
      originX: 'center', originY: 'center'
    });

    const group = new Group([rect, text], { left: 300, top: 200 });

    group.getObjects().forEach((obj: FabricObject) => {
      console.log(obj.width);
    })

    // group.setControlVisible('mtr', false);

    group.controls['deleteControl'] = new Control({
      x: 0.5, y: -0.5, offsetY: -16, cursorStyle: 'pointer',
      mouseUpHandler: (eventData, transform) => {
        const target = transform.target;
        const canvas = target.canvas;
        if (canvas) {
          canvas.remove(target);
          canvas.requestRenderAll();
        }
        return true;
      },
      render: (ctx, left, top, styleOverride, fabricObject) => {
        const size = 24;
        ctx.save();
        ctx.translate(left, top);
        ctx.beginPath();
        ctx.arc(0, 0, size / 2, 0, 2 * Math.PI, false);
        ctx.fillStyle = 'red';
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('X', 0, 1);
        ctx.restore();
      }
    });

    group.controls['cloneControl'] = new Control({
      x: -0.5, y: -0.5, offsetY: -16, cursorStyle: 'copy',
      mouseUpHandler: (eventData, transform) => {
        const target = transform.target;
        const canvas = target.canvas;
        target.clone().then((cloned: any) => {
          cloned.left += 50; cloned.top += 50;
          if (canvas) {
            canvas.add(cloned);
            canvas.setActiveObject(cloned);
            canvas.requestRenderAll();
          }
        });
        return true;
      },
      render: (ctx, left, top, styleOverride, fabricObject) => {
        const size = 24;
        ctx.save();
        ctx.translate(left, top);
        ctx.beginPath();
        ctx.arc(0, 0, size / 2, 0, 2 * Math.PI, false);
        ctx.fillStyle = 'blue';
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('C', 0, 1);
        ctx.restore();
      }
    });

    const editableHeadline = new IText('Double-click to Edit Me', {
      left: 50, top: 350, fontFamily: 'Fira Code', fill: '#000dffff', fontSize: 24
    });

    this.canvas.add(editableHeadline);
    this.canvas.add(group);
    this.canvas.add(polyline);
  }

  toggleDrawingMode() {
    this.isDrawingMode = !this.isDrawingMode;
    this.canvas.isDrawingMode = this.isDrawingMode;
    if (this.isDrawingMode && !this.canvas.freeDrawingBrush) {
      this.setBrush('Pencil');
    }
  }

  // --- UPDATED SET BRUSH METHOD ---
  setBrush(brushType: 'Pencil' | 'Spray' | 'Circle' | 'Eraser') {
    if (!this.canvas) return;
    this.currentBrushType = brushType; // Update UI state

    let brush;

    switch (brushType) {
      case 'Spray':
        brush = new SprayBrush(this.canvas);
        brush.width = 35;
        brush.density = 20;
        brush.dotWidth = 2;
        brush.color = 'black';
        break;
      case 'Circle':
        brush = new CircleBrush(this.canvas);
        brush.width = 15;
        brush.color = 'black';
        break;

      // NEW: Eraser Implementation
      case 'Eraser':
        brush = new PencilBrush(this.canvas);
        brush.width = 30; // Erasers are usually thicker
        brush.color = 'white'; // Matches canvas background color
        break;

      case 'Pencil':
      default:
        brush = new PencilBrush(this.canvas);
        brush.width = 5;
        brush.color = 'black';
        break;
    }

    this.canvas.freeDrawingBrush = brush;
  }

  changeBrushColor(event: any) {
    if (this.canvas && this.canvas.freeDrawingBrush) {
      this.canvas.freeDrawingBrush.color = event.target.value;
    }
  }

  addAdvancedFeatures() {
    const sunGradient = new Gradient({
      type: 'radial',
      coords: { r1: 0, r2: 50, x1: 50, y1: 50, x2: 50, y2: 50 },
      colorStops: [{ offset: 0, color: 'yellow' }, { offset: 1, color: 'orange' }]
    });

    const dropShadow = new Shadow({
      color: 'rgba(0,0,0,0.5)', blur: 20, offsetX: 10, offsetY: 10
    });

    const sun = new Circle({
      radius: 50, fill: sunGradient, shadow: dropShadow, left: 650, top: 50
    });

    this.canvas.add(sun);
  }

  addImage() {
    FabricImage.fromURL('assets/img/profile.png').then((img) => {
      img.set({ left: 450, top: 250, scaleX: 0.5, scaleY: 0.5, originX: 'center', originY: 'center' });
      this.canvas.add(img);
    }).catch((err) => console.error(err));
  }

  addSecondImage() {
    FabricImage.fromURL('assets/img/admin_image.png').then((img) => {
      img.set({ left: 500, top: 450, scaleX: 0.2, scaleY: 0.2, originX: 'right', originY: 'bottom' });
      const brightFilter = new filters.Brightness({ brightness: 0.1 });
      img.filters.push(brightFilter);
      img.applyFilters();
      this.canvas.add(img);
    }).catch((err) => console.error(err));
  }
}
