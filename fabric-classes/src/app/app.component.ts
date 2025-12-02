import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { Canvas, Rect, Circle, Ellipse, ActiveSelection, IText, Group, Gradient, Path, Triangle, loadSVGFromURL, FabricObject, Shadow, Textbox } from 'fabric';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="container">
      <h1>Fabric.js v6 + Shadows</h1>

      <div class="canvas-wrapper">
        <canvas #canvasEl width="800" height="500"></canvas>
      </div>
      <p style="margin-top: 10px; color: #666;">
        <i>Check the Triangle for a Drop Shadow and Text for a Neon Glow!</i>
      </p>
    </div>
  `,
  styles: [`
    .container {
      display: flex; flex-direction: column; align-items: center; font-family: 'Segoe UI', sans-serif;
      padding: 20px; background-color: #f9f9f9; min-height: 100vh;
    }
    .canvas-wrapper {
      border: 1px solid #ccc; box-shadow: 0 4px 6px rgba(0,0,0,0.1); background-color: white;
    }
    code { background: #eee; padding: 2px 4px; border-radius: 4px; font-family: monospace;}
  `]
})
export class AppComponent implements AfterViewInit, OnDestroy {

  @ViewChild('canvasEl') canvasEl!: ElementRef<HTMLCanvasElement>;
  private canvas!: Canvas;
  private text!: IText;
  private textbox!: Textbox;
  jsonString = '';

  ngAfterViewInit(): void {
    this.canvas = new Canvas(this.canvasEl.nativeElement, {
      backgroundColor: '#fafafa',
      selectionColor: 'rgba(0, 0, 255, 0.1)',
      selectionBorderColor: 'rgba(0, 0, 0, 0.1)',
      selectionLineWidth: 1,
      preserveObjectStacking: true,
      renderOnAddRemove: false,
    });

    const dropShadow = new Shadow({
      color: 'rgba(0,0,0,0.5)',
      blur: 20,
      offsetX: 0,
      offsetY: 15
    });

    const neonGlow = new Shadow({
      color: '#00d9fb',
      blur: 30,
      offsetX: 0,
      offsetY: 0
    });

    const linearGradient = new Gradient({
      type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 1, y2: 1 },
      colorStops: [{ offset: 0, color: '#e74c3c' }, { offset: 1, color: '#8e44ad' }]
    });

    const radialGradient = new Gradient({
      type: 'radial', gradientUnits: 'percentage',
      coords: { x1: 0.5, y1: 0.5, r1: 0, x2: 0.5, y2: 0.5, r2: 0.5 },
      colorStops: [{ offset: 0, color: 'white' }, { offset: 1, color: '#3498db' }]
    });

    const textGradient = new Gradient({
      type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 1, y2: 0 },
      colorStops: [
        { offset: 0, color: 'red' }, { offset: 0.33, color: 'green' },
        { offset: 0.66, color: 'blue' }, { offset: 1, color: 'purple' }
      ]
    });

    const rect = new Rect({
      left: 200, top: 100, width: 100, height: 100,
      fill: linearGradient, rx: 5, ry: 5,
      originX: 'center', originY: 'center',
      borderColor: 'rgb(0, 0, 0, 0.5)', cornerColor: 'rgb(0, 0, 0, 0.5)'
    });

    const circle = new Circle({
      left: 350, top: 100, radius: 60,
      fill: radialGradient,
      originX: 'center', originY: 'center',
      borderColor: 'rgb(0, 0, 0, 0.5)', cornerColor: 'rgb(0, 0, 0, 0.5)'
    });

    const ellipse = new Ellipse({
      left: 500, top: 100, rx: 50, ry: 30,
      fill: '#2ecc71',
      originX: 'center', originY: 'center',
      borderColor: 'rgb(0, 0, 0, 0.5)', cornerColor: 'rgb(0, 0, 0, 0.5)'
    });

    const triangle = new Triangle({
      left: 350, top: 250, width: 100, height: 70,
      fill: '#f1c40f', stroke: '#b7950b', strokeWidth: 1,
      originX: 'center', originY: 'center',
      cornerColor: 'black', borderColor: 'black',
      shadow: neonGlow
    })

    this.text = new IText('Gradient Text', {
      left: 400, top: 400,
      originX: 'center', originY: 'center',
      fontFamily: 'Roboto', fontSize: 30, fontWeight: 'bold',
      fill: textGradient,
      borderColor: 'rgb(0, 0, 0, 0.5)', cornerColor: 'rgb(0, 0, 0, 0.5)',
      cursorColor: 'blue', selectionColor: 'rgba(0, 0, 0, 0.5)',
      shadow: neonGlow
    });

    this.textbox = new Textbox('This is a textbox class, it can be used for paragraphs', {
      left: 550, top: 300, fontSize: 20, width: 200
    })

    this.textbox.styles = {
      '0' : {
        '5' : { fill: 'red', fontStyle: 'italic'},
        '6' : { fill: 'red', fontStyle: 'italic'},
        '7' : { fill: 'red', fontStyle: 'italic'},
        '8' : { fill: 'red', fontStyle: 'italic'},
        '9' : { fill: 'red', fontStyle: 'italic'},
        '10' : { fill: 'red', fontStyle: 'italic'},
        '11' : { fill: 'red', fontStyle: 'italic'},
        '12' : { fill: 'red', fontStyle: 'italic'},
        '13' : { fill: 'red', fontStyle: 'italic'},
        '14' : { fill: 'red', fontStyle: 'italic'},
        '15' : { fill: 'green', fontWeight: 'bold'},
        '16' : { fill: 'green', fontWeight: 'bold'},
        '17' : { fill: 'green', fontWeight: 'bold'},
        '18' : { fill: 'green', fontWeight: 'bold'},
        '19' : { fill: 'green', fontWeight: 'bold'},
        '20' : { fill: 'green', fontWeight: 'bold'},
        '21' : { fill: 'green', fontWeight: 'bold'},
        '22' : { fill: 'green', fontWeight: 'bold'},
        '23' : { fill: 'green', fontWeight: 'bold'},
        '24' : { fill: 'green', fontWeight: 'bold'},
        '25' : { fill: 'green', fontWeight: 'bold'},
        '26' : { fill: 'green', fontWeight: 'bold'},
      }
    };

    const diamondPathString = 'M 50 0 L 100 50 L 50 100 L 0 50 z';

    const diamond = new Path(diamondPathString, {
      left: 650,
      top: 100,
      fill: '#00bcd4',
      stroke: '#008ba3',
      strokeWidth: 2,
      originX: 'center',
      originY: 'center',
      borderColor: 'rgb(0, 0, 0, 0.5)',
      cornerColor: 'rgb(0, 0, 0, 0.5)'
    });

    this.canvas.add(rect, circle, ellipse, triangle, this.text, diamond, this.textbox);

    const selection = new ActiveSelection([rect, circle, ellipse, diamond], {
      canvas: this.canvas,
      borderColor: '#8e44ad',
      borderDashArray: [10, 5],
      borderScaleFactor: 2,
      cornerColor: '#00d9fbff',
      cornerSize: 12,
      cornerStyle: 'rect',
      transparentCorners: false,
      padding: 10
    });

    this.canvas.setActiveObject(selection);

    this.canvas.on('selection:created', (e) => console.log('Selection Created:', e.selected));
    this.canvas.on('selection:cleared', () => console.log('Selection Cleared'));
    this.canvas.on('mouse:down', (options) => {
      if (options.scenePoint) {
        console.log(`Canvas Clicked at: X=${Math.round(options.scenePoint.x)}, Y=${Math.round(options.scenePoint.y)}`);
      }
    });

    this.addTigerSVG();

    this.canvas.requestRenderAll();
    this.saveCanvasAsJSON();
  }

  saveCanvasAsJSON() {
    const json = this.canvas.toJSON();
    this.jsonString = JSON.stringify(json);
    localStorage.setItem('jsonString', this.jsonString);
  }

  addTigerSVG() {
    const svgURL = 'assets/img/tiger.svg';

    loadSVGFromURL(svgURL).then((result) => {
      const objects = result.objects;
      const options = result.options;

      const validObjects = objects.filter((obj): obj is FabricObject => obj !== null);

      if (validObjects.length === 0) return;

      const svgGroup = new Group(validObjects, options);

      svgGroup.set({
        left: 150,
        top: 350,
        scaleX: 0.3,
        scaleY: 0.3,
        originX: 'center',
        originY: 'center',
        shadow: new Shadow({
          color: 'rgba(255, 0, 0, 0.5)',
          blur: 20,
          offsetX: 0,
          offsetY: 10
        })
      });

      this.canvas.add(svgGroup);
      this.canvas.requestRenderAll();
    }).catch((err) => {
      console.error('Could not load SVG:', err);
    });
  }

  ngOnDestroy(): void {
    if (this.canvas) {
      this.canvas.dispose();
    }
  }
}
