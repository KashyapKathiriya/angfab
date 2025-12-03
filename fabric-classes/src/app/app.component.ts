import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
// 1. Import Pattern and util
import { Canvas, Rect, Circle, Ellipse, ActiveSelection, IText, Group, Gradient, Path, Triangle, loadSVGFromURL, FabricObject, Shadow, Textbox, Point, Pattern, util } from 'fabric';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="container">
      <h1>Fabric.js Text Pattern</h1>
      <div class="canvas-wrapper">
        <canvas #canvasEl width="800" height="500"></canvas>
      </div>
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

    const dropShadow = new Shadow({ color: 'rgba(0,0,0,0.5)', blur: 20, offsetX: 0, offsetY: 15 });
    const neonGlow = new Shadow({ color: '#00d9fb', blur: 30, offsetX: 0, offsetY: 0 });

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
    });

    triangle.setControlsVisibility({ mtr: false, })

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
      left: 550, top: 300, fontSize: 35, width: 250,
      fontWeight: 'bold'
    });

    // NOTE: I removed the 'fill' properties from here.
    // If you keep 'fill': 'red', the pattern will NOT show on those specific letters.
    this.textbox.styles = {
      '0' : {
        '5' : { fontStyle: 'italic'}, // removed fill
        '6' : { fontStyle: 'italic'},
        '7' : { fontStyle: 'italic'},
        '8' : { fontStyle: 'italic'},
        '9' : { fontStyle: 'italic'},
        '10' : { fontStyle: 'italic'},
        '11' : { fontStyle: 'italic'},
        '12' : { fontStyle: 'italic'},
        '13' : { fontStyle: 'italic'},
        '14' : { fontStyle: 'italic'},
        '15' : { fontWeight: 'bold'}, // removed fill
        '16' : { fontWeight: 'bold'},
        '17' : { fontWeight: 'bold'},
        '18' : { fontWeight: 'bold'},
        '19' : { fontWeight: 'bold'},
        '20' : { fontWeight: 'bold'},
        '21' : { fontWeight: 'bold'},
        '22' : { fontWeight: 'bold'},
        '23' : { fontWeight: 'bold'},
        '24' : { fontWeight: 'bold'},
        '25' : { fontWeight: 'bold'},
        '26' : { fontWeight: 'bold'},
      }
    };

    const diamondPathString = 'M 50 0 L 100 50 L 50 100 L 0 50 z';

    const diamond = new Path(diamondPathString, {
      left: 650, top: 100, fill: '#00bcd4', stroke: '#008ba3', strokeWidth: 2,
      originX: 'center', originY: 'center',
      borderColor: 'rgb(0, 0, 0, 0.5)', cornerColor: 'rgb(0, 0, 0, 0.5)'
    });

    this.canvas.add(rect, circle, ellipse, triangle, this.text, diamond, this.textbox);

    // ... [Selection logic remains the same] ...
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

    // ... [Event listeners remain the same] ...
    this.canvas.on('mouse:wheel', (options) => {
      var delta = options.e.deltaY;
      var zoom = this.canvas.getZoom();
      zoom *= 0.995 ** delta;
      if(zoom > 5) zoom = 5;
      if(zoom < 0.5 ) zoom = 0.5;
      const point = new Point(options.e.offsetX, options.e.offsetY);
      this.canvas.zoomToPoint(point, zoom);
      this.canvas.requestRenderAll();
      options.e.preventDefault();
      options.e.stopPropagation();
    })

    this.addTigerSVG();

    // 2. Call the pattern function
    this.addTextPattern();

    this.canvas.requestRenderAll();
  }

  // 3. Define the Pattern Logic
  async addTextPattern() {
    // Using a simple texture image URL
    const imgUrl = 'https://fabricjs.com/assets/pug_small.jpg';

    try {
      // util.loadImage returns a promise in Fabric 6 context usually,
      // or we can wrap it if using an older signature.
      // In strictly typed v6, util.loadImage returns Promise<HTMLImageElement>
      const img = await util.loadImage(imgUrl);

      const pattern = new Pattern({
        source: img,
        repeat: 'repeat', // 'repeat', 'repeat-x', 'repeat-y', 'no-repeat'
      });

      // Apply the pattern to the textbox fill
      this.textbox.set('fill', pattern);

      // Re-render to see changes
      this.canvas.requestRenderAll();
      console.log('Pattern applied to Textbox');

    } catch (error) {
      console.error('Error loading pattern image:', error);
    }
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
        left: 150, top: 350, scaleX: 0.3, scaleY: 0.3,
        originX: 'center', originY: 'center',
        shadow: new Shadow({ color: 'rgba(255, 0, 0, 0.5)', blur: 20, offsetX: 0, offsetY: 10 })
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
