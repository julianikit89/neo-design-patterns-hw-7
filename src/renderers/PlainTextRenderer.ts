
    import { BaseRenderer } from "./BaseRenderer";

    export class PlainTextRenderer extends BaseRenderer {
      public renderHeader(level: number, text: string): string {
        return text.toUpperCase();
      }

      public renderParagraph(text: string): string {
        return text;
      }

      public renderList(items: string[]): string {
        return items.map((item) => `* ${item}`).join("\n");
      }
    }