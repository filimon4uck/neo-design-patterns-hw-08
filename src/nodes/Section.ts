import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class Section implements DocNode {
  constructor(
    private title: string,
    private renderer: DocRenderer,
    private children: DocNode[] = [],
    private level: number = 1
  ) {}

  add(child: DocNode): void {
    this.children.push(child);
  }

  render(): string {
    const start = performance.now()
    const header = this.renderer.renderHeader(this.level, this.title)
    const content = this.children.map(child => child.render())
    const end = performance.now()
    const renderTime = end - start

    RenderEventPublisher.notify({ type: "Section", content:this.title,level:this.level,renderTime:renderTime, items:content}as RenderContext)
    return header + content.join("")
  }
}
