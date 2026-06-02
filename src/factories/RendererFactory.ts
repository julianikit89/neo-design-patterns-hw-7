
    import { DocRenderer } from "../interfaces/DocRenderer";
    import { HTMLRenderer } from "../renderers/HTMLRenderer";
    import { MarkdownRenderer } from "../renderers/MarkdownRenderer";
    import { PlainTextRenderer } from "../renderers/PlainTextRenderer";

    export type RendererType = "html" | "markdown" | "plain";

    export class RendererFactory {
      public static create(type: RendererType): DocRenderer {
        if (type === "html") {
          return new HTMLRenderer();
        }

        if (type === "plain") {
          return new PlainTextRenderer();
        }

        return new MarkdownRenderer();
      }

      public static getSupportedFormats(): RendererType[] {
        return ["html", "markdown", "plain"];
      }
    }