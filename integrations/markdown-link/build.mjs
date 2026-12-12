import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { DOMParser } from "@xmldom/xmldom";

const directory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(directory, "../..");

const svgPath = path.join(directory, "assets/link.svg");
const sourcePath = path.join(directory, "src/index.js");
const outputPath = path.join(root, "dist/markdown-link.js");

const svgSource = await readFile(svgPath, "utf8");
const source = await readFile(sourcePath, "utf8");

const document = new DOMParser().parseFromString(
    svgSource,
    "image/svg+xml"
);

function serializeNode(node) {
    if (node.nodeType === 1) {
        const attributes = Array.from(node.attributes)
            .filter(attribute => !attribute.name.startsWith("xmlns"))
            .map(attribute => [attribute.name, attribute.value]);

        const children = Array.from(node.childNodes)
            .map(serializeNode)
            .filter(Boolean);

        return {
            type: "element",
            name: node.nodeName,
            attributes,
            children,
        };
    }

    if (node.nodeType === 3 && node.nodeValue.trim()) {
        return {
            type: "text",
            value: node.nodeValue,
        };
    }

    return null;
}

const svgTree = serializeNode(document.documentElement);

const iconFactory = `
const MARKDOWN_LINK_ICON = ${JSON.stringify(svgTree)};

function createMarkdownLinkIcon() {
    const namespace = "http://www.w3.org/2000/svg";

    function createNode(node) {
        if (node.type === "text") {
            return document.createTextNode(node.value);
        }

        const element = document.createElementNS(namespace, node.name);

        for (const [name, value] of node.attributes) {
            element.setAttribute(name, value);
        }

        for (const child of node.children) {
            element.appendChild(createNode(child));
        }

        return element;
    }

    return createNode(MARKDOWN_LINK_ICON);
}
`;

await mkdir(path.dirname(outputPath), { recursive: true });

await writeFile(
    outputPath,
    `${iconFactory}\n${source}`,
    "utf8"
);

console.log("Built dist/markdown-link.js");