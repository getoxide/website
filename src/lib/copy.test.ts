import { describe, expect, it, vi } from "vitest";
import { COPY_SCRIPT } from "./copy";

type FakeNode = {
  tagName: string;
  id?: string;
  type?: string;
  className: string;
  textContent: string;
  attributes: Record<string, string>;
  nextElementSibling: FakeNode | null;
  setAttribute(name: string, value: string): void;
  getAttribute(name: string): string | null;
  closest?(selector: string): FakeNode | null;
};

/** Just enough DOM for the inline script: N code blocks each with a `<pre>`. */
function fakeDocument(
  texts: string[],
  readyState: "complete" | "loading" = "complete",
) {
  const docListeners: Record<string, (e: unknown) => void> = {};
  const byId = new Map<string, FakeNode>();
  const buttons: FakeNode[] = [];
  const tips: FakeNode[] = [];

  const blocks = texts.map((text, i) => {
    const pre: FakeNode = {
      tagName: "PRE",
      id: "",
      className: "",
      textContent: text,
      attributes: {},
      nextElementSibling: null,
      setAttribute(name: string, value: string) {
        this.attributes[name] = value;
      },
      getAttribute(name: string) {
        return this.attributes[name] ?? null;
      },
    };
    const children: FakeNode[] = [];
    const block = {
      attributes: {
        "data-copy-class": "copy-hash",
        "data-copy-status-class": "copy-status",
      } as Record<string, string>,
      getAttribute(name: string) {
        return this.attributes[name] ?? null;
      },
      setAttribute(name: string, value: string) {
        this.attributes[name] = value;
      },
      querySelector: () => pre,
      appendChild: (node: FakeNode) => {
        const prev = children.at(-1);
        if (prev) prev.nextElementSibling = node;
        children.push(node);
        if (node.tagName === "BUTTON") buttons.push(node);
        if (node.tagName === "SPAN") tips.push(node);
      },
      pre,
      index: i,
    };
    return block;
  });

  const document = {
    readyState,
    _oxCopy: false,
    querySelectorAll: () => blocks,
    getElementById: (id: string) => {
      if (byId.has(id)) return byId.get(id)!;
      for (const b of blocks) {
        if (b.pre.id === id) {
          byId.set(id, b.pre);
          return b.pre;
        }
      }
      return null;
    },
    createElement: (tag: string) => {
      const node: FakeNode = {
        tagName: tag.toUpperCase(),
        type: "",
        className: "",
        textContent: "",
        attributes: {},
        nextElementSibling: null,
        setAttribute(name: string, value: string) {
          this.attributes[name] = value;
        },
        getAttribute(name: string) {
          return this.attributes[name] ?? null;
        },
        closest(selector: string) {
          if (
            selector === 'button[command="--copy"]' &&
            this.tagName === "BUTTON" &&
            this.attributes.command === "--copy"
          ) {
            return this;
          }
          return null;
        },
      };
      return node;
    },
    addEventListener(name: string, fn: (e: unknown) => void) {
      docListeners[name] = fn;
    },
  };

  return { document, blocks, buttons, tips, docListeners };
}

function install(
  texts: string | string[] = "echo hi\n",
  opts: { clipboard?: boolean; reject?: boolean } = {},
) {
  const list = Array.isArray(texts) ? texts : [texts];
  const { document, blocks, buttons, tips, docListeners } = fakeDocument(list);
  const writeText = opts.reject
    ? vi.fn().mockRejectedValue(new Error("denied"))
    : vi.fn().mockResolvedValue(undefined);
  let nextTimerId = 1;
  const timers = new Map<number, () => void>();
  const setTimeoutFn = (fn: () => void) => {
    const id = nextTimerId++;
    timers.set(id, fn);
    return id;
  };
  const clearTimeoutFn = (id: number) => {
    timers.delete(id);
  };
  new Function(
    "document",
    "navigator",
    "window",
    "setTimeout",
    "clearTimeout",
    COPY_SCRIPT,
  )(
    document,
    opts.clipboard === false ? {} : { clipboard: { writeText } },
    {},
    setTimeoutFn,
    clearTimeoutFn,
  );

  const click = (button: FakeNode) =>
    docListeners.click?.({ defaultPrevented: false, target: button });

  return { blocks, buttons, tips, writeText, timers, click };
}

describe("COPY_SCRIPT (Design system, Code block)", () => {
  it("adds the Copy button and empty status region only when the script runs", () => {
    const { blocks, buttons, tips } = install();
    expect(buttons).toHaveLength(1);
    expect(buttons[0].type).toBe("button");
    expect(buttons[0].className).toBe("copy-hash");
    expect(buttons[0].textContent).toBe("Copy");
    expect(buttons[0].getAttribute("command")).toBe("--copy");
    expect(buttons[0].getAttribute("commandfor")).toBe("copy-pre-0");
    expect(tips).toHaveLength(1);
    expect(tips[0].getAttribute("role")).toBe("status");
    expect(tips[0].className).toBe("copy-status");
    expect(tips[0].textContent).toBe("");
    expect(blocks[0].getAttribute("data-copy-ready")).toBe("");
  });

  it("copies the code without the highlighter's trailing newline", () => {
    const { buttons, writeText, click } = install();
    click(buttons[0]);
    expect(writeText).toHaveBeenCalledWith("echo hi");
  });

  it("confirms the copy, announces it, then restores the label", async () => {
    const { buttons, tips, timers, click } = install();
    click(buttons[0]);
    await Promise.resolve();
    expect(buttons[0].textContent).toBe("Copied");
    expect(tips[0].textContent).toBe("Copied");
    expect(timers.size).toBe(1);
    for (const fn of timers.values()) fn();
    expect(buttons[0].textContent).toBe("Copy");
    expect(tips[0].textContent).toBe("");
  });

  it("copies each block's own text when multiple code blocks exist", async () => {
    const { buttons, tips, writeText, click } = install([
      "first cmd\n",
      "second cmd\n",
    ]);
    expect(buttons).toHaveLength(2);
    click(buttons[0]);
    await Promise.resolve();
    expect(writeText).toHaveBeenCalledWith("first cmd");
    expect(buttons[0].textContent).toBe("Copied");
    expect(buttons[1].textContent).toBe("Copy");
    expect(tips[0].textContent).toBe("Copied");
    expect(tips[1].textContent).toBe("");
  });

  it("clears previous timeout on rapid repeat clicks and varies repeated status for VoiceOver", async () => {
    const { buttons, tips, timers, click } = install();
    click(buttons[0]);
    await Promise.resolve();
    expect(tips[0].textContent).toBe("Copied");
    expect(timers.size).toBe(1);

    click(buttons[0]);
    await Promise.resolve();
    expect(timers.size).toBe(1);
    expect(tips[0].textContent).toBe("Copied\u00A0");
  });

  it("announces Copy failed when clipboard write rejects", async () => {
    const { buttons, tips, timers, click } = install("echo hi\n", {
      reject: true,
    });
    click(buttons[0]);
    await Promise.resolve();
    await Promise.resolve();
    expect(buttons[0].textContent).toBe("Copy failed");
    expect(tips[0].textContent).toBe("Copy failed");
    for (const fn of timers.values()) fn();
    expect(buttons[0].textContent).toBe("Copy");
    expect(tips[0].textContent).toBe("");
  });

  it("does not add a dead button when the clipboard is unavailable", () => {
    const { blocks, buttons } = install("echo hi", { clipboard: false });
    expect(buttons).toHaveLength(0);
    expect(blocks[0].getAttribute("data-copy-ready")).toBe("");
  });
});
