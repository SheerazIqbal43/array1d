import React, { useState } from 'react';

interface CodeBlockProps {
  code: string[] | string;
  highlightLine?: number | null;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, highlightLine }) => {
  const [copied, setCopied] = useState(false);

  const codeAsString = Array.isArray(code) ? code.join('\n') : code;
  const lines = Array.isArray(code) ? code : code.split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(codeAsString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-800 rounded-lg my-4 relative shadow-lg">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 bg-gray-600 hover:bg-green-500 text-white text-xs font-bold py-1 px-2 rounded transition-colors duration-200 z-10"
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>
      <pre className="p-4 text-sm text-white overflow-x-auto">
        <code className="language-c">
          {lines.map((line, index) => (
            <span
              key={index}
              className={`block -mx-4 px-4 rounded-sm transition-colors duration-300 ${index === highlightLine ? 'bg-sky-900' : ''}`}
            >
              {/* Using a non-breaking space for empty lines to preserve height */}
              {line || '\u00A0'}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;