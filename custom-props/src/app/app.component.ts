import { Component, AfterViewInit } from '@angular/core';
import { Canvas, Rect, FabricObject, TPointerEventInfo } from 'fabric';

interface CustomFabricObject extends FabricObject {
  customId?: string;
  description?: string;
  interact?: () => void;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="container">
      <h1>{{ title }}</h1>
    <canvas id="canvas" width="600" height="400" style="border:1px solid #ccc"></canvas>
    </div>
  `,
  styles: `.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-family: "Roboto", sans-serif;
  }`
})
export class AppComponent implements AfterViewInit {
  title = 'Fabric v6 Custom Props';

  canvas!: Canvas;

  ngAfterViewInit() {
    this.canvas = new Canvas('canvas');
    this.addRect();
  }

  addRect() {
    const rect = new Rect({
      left: 100,
      top: 50,
      fill: 'red',
      stroke: 'black',
      width: 200,
      height: 200,
    }) as CustomFabricObject;

    rect.customId = 'rectangle: 1';
    rect.description = 'This is the number of shape.';

    const originalObject = rect.toObject.bind(rect);

    rect.toObject = (props: string[] = []) => {
      return originalObject([...props, 'customId', 'description']);
    };

    rect.interact = function (this: CustomFabricObject) {
      console.log('Interaction triggered!');
      const currentOpacity = this.opacity ?? 1;
      this.set('opacity', currentOpacity === 1 ? 0.5 : 1);

      this.fire('custom:opacityToggled' as any, {
        target: this,
        newVal: currentOpacity,
        timestamp: new Date().toLocaleString()
      });

      this.canvas?.requestRenderAll();
    }

    rect.on('custom:opacityToggled' as any, (e: any) => {
      console.log(`Event Received: ID: ${e.target.customId}`);
      console.log(`Event Payload: New Opacity: ${e.newVal}`);
      console.log(`timestamp: ${e.timestamp}`)
    });

    rect.on('mousedown', (e: TPointerEventInfo) => {
      if (rect.interact) {
        rect.interact();
      }
    })

    this.canvas.add(rect);

    console.log('JSON Export: ', JSON.stringify(rect.toObject()));
    console.log('Object: ', rect.toObject());
  }
}
