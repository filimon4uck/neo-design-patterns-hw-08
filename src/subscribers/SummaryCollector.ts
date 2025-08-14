import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { RenderContext } from "../interfaces/RenderContext";

export class SummaryCollector implements RenderEventSubscriber {
  private counts: Record<string, number> = {} 
  update(context: RenderContext): void {
    if (!this.counts[context.type]) { 
      this.counts[context.type] = 0;
    }
    this.counts[context.type]+=1;
    
  }
  showSummary():void { 
    console.log(`Summary Rendered ${Object.entries(this.counts).map(entry=> ` ${entry[1]} ${String(entry[0]).toLowerCase()}` )}`)
  }
}
