import React from "react";
import Image from "next/image";

type ArticleBodyProps = {
  content: string;
};

/**
 * Pomoćna funkcija za renderovanje inline markdown elemenata:
 * - Bold: **tekst**
 * - Italic: *tekst*
 * - Inline code: `kod`
 * - Linkovi: [tekst](url)
 * - Slike: ![alt](src)
 */
function renderInline(text: string): React.ReactNode[] {
  // Regex za prepoznavanje: linkova, slika, inline koda, bolda, italica
  const tokenRegex =
    /(!?\[(?:[^\]]+)\]\((?:[^)]+)\))|(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;

  const elements: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    const matchIndex = match.index;
    if (matchIndex > lastIndex) {
      elements.push(text.substring(lastIndex, matchIndex));
    }

    const token = match[0];
    if (token.startsWith("![") && token.includes("](")) {
      const altMatch = token.match(/!\[(.*?)\]\((.*?)\)/);
      if (altMatch) {
        const [, alt, src] = altMatch;
        elements.push(
          <span key={matchIndex} className="my-6 block overflow-hidden rounded-xl border border-theme">
            <img
              src={src}
              alt={alt}
              className="max-h-[480px] w-full object-contain bg-black/20"
              loading="lazy"
            />
            {alt ? (
              <span className="block px-4 py-2 text-center text-xs text-theme-muted">
                {alt}
              </span>
            ) : null}
          </span>
        );
      }
    } else if (token.startsWith("[") && token.includes("](")) {
      const linkMatch = token.match(/\[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        const [, linkText, href] = linkMatch;
        const isExternal = href.startsWith("http://") || href.startsWith("https://");
        elements.push(
          <a
            key={matchIndex}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="text-cyan-400 underline underline-offset-4 transition-colors hover:text-cyan-300"
          >
            {renderInline(linkText)}
          </a>
        );
      }
    } else if (token.startsWith("`") && token.endsWith("`")) {
      elements.push(
        <code
          key={matchIndex}
          className="rounded border border-theme/80 bg-black/20 px-1.5 py-0.5 font-mono text-[0.875em] text-cyan-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      elements.push(
        <strong key={matchIndex} className="font-semibold text-theme-primary">
          {renderInline(token.slice(2, -2))}
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      elements.push(
        <em key={matchIndex} className="italic">
          {renderInline(token.slice(1, -1))}
        </em>
      );
    }

    lastIndex = matchIndex + token.length;
  }

  if (lastIndex < text.length) {
    elements.push(text.substring(lastIndex));
  }

  return elements;
}

export default function ArticleBody({ content }: ArticleBodyProps) {
  if (!content) return null;

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const nodes: React.ReactNode[] = [];

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Prazne linije
    if (!trimmed) {
      i++;
      continue;
    }

    // Code block: ```
    if (trimmed.startsWith("```")) {
      const language = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // Skip closing ```
      nodes.push(
        <div
          key={`code-${blockKey++}`}
          className="my-6 overflow-hidden rounded-xl border border-theme theme-card-muted"
        >
          {language ? (
            <div className="border-b border-theme px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-400">
              {language}
            </div>
          ) : null}
          <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-cyan-300">
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Horizontalna linija: --- ili ***
    if (/^(---|---|\*\*\*)$/.test(trimmed)) {
      nodes.push(
        <hr
          key={`hr-${blockKey++}`}
          className="my-8 border-t border-theme/60"
        />
      );
      i++;
      continue;
    }

    // Naslovi
    if (trimmed.startsWith("# ")) {
      nodes.push(
        <h1
          key={`h1-${blockKey++}`}
          className="mt-10 mb-4 text-2xl font-bold text-theme-primary md:text-3xl"
        >
          {renderInline(trimmed.slice(2))}
        </h1>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      nodes.push(
        <h2
          key={`h2-${blockKey++}`}
          className="mt-10 mb-4 text-xl font-bold text-theme-primary md:text-2xl"
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      nodes.push(
        <h3
          key={`h3-${blockKey++}`}
          className="mt-8 mb-3 text-lg font-semibold text-theme-primary md:text-xl"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("#### ")) {
      nodes.push(
        <h4
          key={`h4-${blockKey++}`}
          className="mt-6 mb-2 text-base font-semibold text-theme-primary"
        >
          {renderInline(trimmed.slice(5))}
        </h4>
      );
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [trimmed.replace(/^>\s*/, "")];
      i++;
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s*/, ""));
        i++;
      }
      nodes.push(
        <blockquote
          key={`quote-${blockKey++}`}
          className="my-6 rounded-r-xl border-l-2 border-cyan-400 bg-cyan-400/5 px-5 py-3 text-base italic leading-relaxed text-theme-primary"
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx} className={idx > 0 ? "mt-2" : ""}>
              {renderInline(ql)}
            </p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Tabela: | col | col |
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }

      if (tableLines.length >= 2) {
        const headerRow = tableLines[0]
          .split("|")
          .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1)
          .map((cell) => cell.trim());

        const bodyRows = tableLines.slice(2).map((row) =>
          row
            .split("|")
            .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1)
            .map((cell) => cell.trim())
        );

        nodes.push(
          <div
            key={`table-${blockKey++}`}
            className="my-6 overflow-x-auto rounded-xl border border-theme"
          >
            <table className="w-full text-left text-sm text-theme-primary">
              <thead className="border-b border-theme bg-black/20 font-accent text-xs uppercase tracking-wider text-cyan-300">
                <tr>
                  {headerRow.map((header, hIdx) => (
                    <th key={hIdx} className="px-4 py-3 font-semibold">
                      {renderInline(header)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-theme/60">
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-cyan-400/5 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-3 leading-relaxed text-theme-muted">
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // Unordered List (- ili *)
    if (/^[-*]\s+/.test(trimmed)) {
      const listItems: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      nodes.push(
        <ul
          key={`ul-${blockKey++}`}
          className="my-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-theme-muted"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered List (1. 2.)
    if (/^\d+\.\s+/.test(trimmed)) {
      const listItems: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      nodes.push(
        <ol
          key={`ol-${blockKey++}`}
          className="my-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-theme-muted"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Običan pasus
    const paragraphLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(---|---|\*\*\*)$/.test(lines[i].trim())
    ) {
      paragraphLines.push(lines[i].trim());
      i++;
    }

    nodes.push(
      <p
        key={`p-${blockKey++}`}
        className="my-4 text-base leading-relaxed text-theme-primary md:text-lg opacity-90"
      >
        {renderInline(paragraphLines.join(" "))}
      </p>
    );
  }

  return (
    <div
      data-no-translate="true"
      translate="no"
      className="prose-blog max-w-none space-y-2 text-theme-primary"
    >
      {nodes}
    </div>
  );
}
