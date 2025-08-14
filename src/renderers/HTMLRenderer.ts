import { BaseRenderer } from "./BaseRenderer";

export class HTMLRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    return `<h${level}> ${text}</h${level}>\n`
  }
  renderParagraph(text: string): string {
    return `<p>${text}</p>\n`;
  }
  renderList(items: string[]): string {
    return `<ul>\n ${items.map(item=>`<li>${item}</li>`).join("\n")}\n</ul>\n`
  }
  wrapDocument(content: string): string {
    return `<!DOCTYPE html>
<html>

<head>
  <meta charset="UTF-8">
  <title>Document</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      line-height: 1.6;
    }

    h2 {
      color: #2c3e50;
      margin-top: 2em;
    }

    ul {
      list-style-type: disc;
      padding-left: 2em;
    }
  </style>
</head>

<body>
${content}
</body>

</html>
`
  }
}
