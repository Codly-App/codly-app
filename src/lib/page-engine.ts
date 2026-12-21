// Confere uma página HTML/CSS escrita pela pessoa: monta a página dela e a da solução em quadros
// escondidos (sem JavaScript) e compara cada regra (elemento existe, texto igual, estilo igual).
export interface PageRule {
    label: string;
    selector: string;
    property?: string;
    text?: boolean;
}

export interface PageRuleResult {
    label: string;
    ok: boolean;
}

export function pageDocument(html: string) {
    return `<!doctype html><html><head><style>:root{color-scheme:light}</style></head><body>${html}</body></html>`;
}

function load(html: string): Promise<HTMLIFrameElement> {
    return new Promise((resolve) => {
        const frame = document.createElement("iframe");

        frame.setAttribute("sandbox", "allow-same-origin");
        frame.style.cssText =
            "position:fixed;left:-9999px;width:800px;height:600px";
        frame.onload = () => resolve(frame);
        frame.srcdoc = pageDocument(html);
        document.body.appendChild(frame);
    });
}

function readRule(frame: HTMLIFrameElement, rule: PageRule) {
    const element = frame.contentDocument?.querySelector(rule.selector);
    const view = frame.contentWindow;

    if (!element || !view) return null;
    if (rule.text) return (element.textContent ?? "").trim();
    if (rule.property) {
        return view.getComputedStyle(element).getPropertyValue(rule.property);
    }

    return "existe";
}

export async function checkPage(
    student: string,
    solution: string,
    rules: PageRule[],
): Promise<PageRuleResult[]> {
    const [mine, expected] = await Promise.all([load(student), load(solution)]);

    try {
        return rules.map((rule) => {
            const want = readRule(expected, rule);

            return {
                label: rule.label,
                ok: want !== null && readRule(mine, rule) === want,
            };
        });
    } finally {
        mine.remove();
        expected.remove();
    }
}
