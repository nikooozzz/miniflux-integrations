
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DOMParser } from "@xmldom/xmldom";

const __dirname = dirname(fileURLToPath(import.meta.url));

const paths = {
    source: resolve(__dirname, "src/index.js"),
    logo: resolve(__dirname, "assets/logo.svg"),
    output: resolve(__dirname, "../../dist/bluesky.js"),
};

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";

// Convert an SVG XML node into a serializable JavaScript object.
function serializeNode(node) {
    if (node.nodeType === 1) {
        const attributes = [];

        for (let i = 0; i < node.attributes.length; i++) {
            const attribute = node.attributes.item(i);

            // Namespace declarations aren't needed when creating SVG
            // elements with createElementNS().
            if (attribute.namespaceURI === XMLNS_NAMESPACE) {
                continue;
            }

            attributes.push({
                name: attribute.name,
                value: attribute.value,
                namespace: attribute.namespaceURI,
            });
        }

        const children = [];

        for (let i = 0; i < node.childNodes.length; i++) {
            const child = serializeNode(node.childNodes.item(i));

            if (child !== null) {
                children.push(child);
            }
        }

        return {
            type: "element",
            name: node.localName,
            attributes,
            children,
        };
    }

    if (node.nodeType === 3 || node.nodeType === 4) {
        if (!node.nodeValue.trim()) {
            return null;
        }

        return {
            type: "text",
            value: node.nodeValue,
        };
    }

    // Ignore comments and other unsupported node types.
    return null;
}

// Read and parse the logo.
async function buildLogo() {
    const source = await readFile(paths.logo, "utf8");

    const document = new DOMParser().parseFromString(
        source,
        "image/svg+xml"
    );

    const root = document.documentElement;

    if (!root || root.localName !== "svg") {
        throw new Error("The logo file does not contain a valid SVG root.");
    }

    return serializeNode(root);
}

// Generate the runtime SVG creation function.
function generateLogoFactory(logo) {
    return `
const BLUESKY_LOGO = ${JSON.stringify(logo)};

function createBlueskyIcon() {
    function createNode(node) {
        if (node.type === "text") {
            return document.createTextNode(node.value);
        }

        const element = document.createElementNS(
            "${SVG_NAMESPACE}",
            node.name
        );

        for (const attribute of node.attributes) {
            if (attribute.namespace) {
                element.setAttributeNS(
                    attribute.namespace,
                    attribute.name,
                    attribute.value
                );
            } else {
                element.setAttribute(
                    attribute.name,
                    attribute.value
                );
            }
        }

        for (const child of node.children) {
            element.appendChild(createNode(child));
        }

        return element;
    }

    return createNode(BLUESKY_LOGO);
}
`;
}

// Compose the final integration.
async function build() {
    console.log("Building Bluesky integration...");

    const [source, logo] = await Promise.all([
        readFile(paths.source, "utf8"),
        buildLogo(),
    ]);

    const output = [
        "// Generated file. Do not edit directly.",
        "// Source: integrations/bluesky/",
        "",
        generateLogoFactory(logo),
        "",
        source.trim(),
        "",
    ].join("\n");

    await mkdir(dirname(paths.output), { recursive: true });
    await writeFile(paths.output, output, "utf8");

    console.log(`Build complete: ${paths.output}`);
}

build().catch((error) => {
    console.error("Bluesky build failed:", error);
    process.exitCode = 1;
});
