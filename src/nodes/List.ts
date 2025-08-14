import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";
export class List implements DocNode {
  constructor(private items: string[], private renderer: DocRenderer) {}
  render(): string {
    const start = performance.now()
    const result =  this.renderer.renderList(this.items)
    const end = performance.now()
    const renderTime = end- start;
    RenderEventPublisher.notify({
      type: "List",
      content:"",
      items: this.items,
      renderTime:renderTime
      
    } as RenderContext)
    return result
  }
}
