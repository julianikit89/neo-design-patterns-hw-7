
    import { BaseRenderer } from "./BaseRenderer";

    export class MarkdownRenderer extends BaseRenderer {
      public renderHeader(level: number, text: string): string {
        return `${"#".repeat(level)} ${text}`;
      }

      public renderParagraph(text: string): string {
        return text;
      }

      public renderList(items: string[]): string {
        return items.map((item) => `- ${item}`).join("\n");
      }
    }