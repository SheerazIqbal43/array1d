import React, { useState, useEffect, useMemo } from 'react';
import { Array1DVisualizer, Array2DVisualizer } from './components/Visualizers';
import CodeBlock from './components/CodeBlock';

type Section = 'Introduction' | '1D Arrays' | 'Memory Representation' | 'Character Arrays' | 'Scansets' | 'Array Traversal';

const SECTIONS: Section[] = ['Introduction', '1D Arrays', 'Memory Representation', 'Character Arrays', 'Scansets', 'Array Traversal'];

const App: React.FC = () => {
    const [activeSection, setActiveSection] = useState<Section>('Introduction');

    const renderContent = () => {
        switch (activeSection) {
            case 'Introduction': return <IntroductionSection />;
            case '1D Arrays': return <Array1DSection />;
            case 'Memory Representation': return <MemoryRepresentationSection />;
            case 'Character Arrays': return <CharacterArraysSection />;
            case 'Scansets': return <ScansetsSection />;
            case 'Array Traversal': return <ArrayTraversalSection />;
            default: return <IntroductionSection />;
        }
    };

    return (
        <div className="min-h-screen bg-orange-200 p-4 md:p-8 flex items-center justify-center">
            <div className="w-full max-w-7xl mx-auto bg-orange-50 shadow-2xl rounded-lg flex flex-col md:flex-row overflow-hidden">
                <Sidebar activeSection={activeSection} onSelectSection={setActiveSection} />
                <main className="flex-1 p-6 md:p-8 overflow-y-auto" style={{maxHeight: '90vh'}}>
                    {renderContent()}
                    <footer className="text-center text-gray-500 text-sm mt-8 pb-4">
                        Created by: Sheeraz Iqbal
                    </footer>
                </main>
            </div>
        </div>
    );
};

// --- Sidebar Component ---
interface SidebarProps {
    activeSection: Section;
    onSelectSection: (section: Section) => void;
}
const Sidebar: React.FC<SidebarProps> = ({ activeSection, onSelectSection }) => (
    <aside className="w-full md:w-64 bg-sky-700 text-white p-4 md:p-6 flex-shrink-0">
        <h1 className="text-2xl font-bold mb-6 text-center border-b-2 border-sky-500 pb-4">Array Craft</h1>
        <nav>
            <ul>
                {SECTIONS.map(section => (
                    <li key={section} className="mb-2">
                        <button
                            onClick={() => onSelectSection(section)}
                            className={`w-full text-left font-semibold py-2 px-4 rounded transition-colors duration-200 ${activeSection === section ? 'bg-green-500 text-white' : 'hover:bg-sky-600'}`}
                        >
                            {section}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    </aside>
);

// --- Content Sections ---

const ContentCard: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-sky-100 p-6 rounded-lg border-2 border-sky-300 mb-8 shadow-md">
        <h2 className="text-2xl font-bold text-sky-800 mb-4 border-b-2 border-sky-200 pb-2">{title}</h2>
        {children}
    </div>
);

const IntroductionSection: React.FC = () => (
    <div>
        <ContentCard title="What are Arrays?">
            <p className="text-gray-700 leading-relaxed">
                In C programming, an array is a collection of items of the same data type stored at contiguous memory locations. This makes it easier to calculate the position of each element by simply adding an offset to a base value.
                <br /><br />
                <strong>1D Arrays:</strong> Think of a list, like a row of mailboxes. Each mailbox holds one piece of mail (data) and has a unique number (index).
                <br />
                <strong>2D Arrays:</strong> Think of a grid or a spreadsheet, like a checkerboard. Each square is identified by its row and column number.
            </p>
        </ContentCard>
        <ContentCard title="Real-life Examples">
            <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>A list of student names in a class (1D Array of strings).</li>
                <li>A tic-tac-toe board (2D Array of characters).</li>
                <li>A monthly calendar (2D Array of numbers).</li>
                <li>Pixels on a screen (2D Array representing colors).</li>
            </ul>
        </ContentCard>
    </div>
);

const Array1DSection: React.FC = () => {
    const [input, setInput] = useState('5, 12, 8, 3');
    const [array, setArray] = useState<(string|number)[]>(['5', '12', '8', '3']);

    const createArray = () => {
        const newArray = input.split(',').map(s => s.trim()).filter(Boolean);
        setArray(newArray);
    };
    
    const codeString = `// The size is dynamically set based on your input.\nint myArray[${array.length}] = {${array.join(', ')}};`;

    return (
        <ContentCard title="Interactive 1D Array Creation">
            <p className="text-gray-700 mb-4">Enter numbers or strings separated by commas. The visualizer and code will update to match the size you enter.</p>
            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-grow p-2 border border-sky-300 rounded-md"
                    placeholder="e.g., 10, 20, 30"
                />
                <button onClick={createArray} className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">Create</button>
            </div>
            <Array1DVisualizer array={array} />
            <CodeBlock code={codeString} />
        </ContentCard>
    );
};


const MemoryRepresentationSection: React.FC = () => (
    <ContentCard title="Memory Representation of Arrays">
        <p className="text-gray-700 leading-relaxed mb-4">
            The defining feature of an array is that its elements are stored in <strong>contiguous</strong> memory locations. This means they are all next to each other in a single block of memory.
            <br/><br/>
            The computer can find any element just by knowing the starting address of the array, the size of each element, and the element's index.
            The formula is: <code>address of element[i] = base_address + (i * size_of_element)</code>.
        </p>
        <p className="text-gray-700 leading-relaxed font-semibold mb-2">Example: An integer array <code>int arr[4];</code></p>
        <p className="text-gray-700 leading-relaxed mb-4">
            Let's assume an <code>int</code> takes up 4 bytes and the array starts at memory address <code>2000</code>.
        </p>
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr>
                        <th className="border-b-2 border-sky-500 p-2 bg-sky-200 text-sky-800">Element</th>
                        <th className="border-b-2 border-sky-500 p-2 bg-sky-200 text-sky-800">Memory Address</th>
                        <th className="border-b-2 border-sky-500 p-2 bg-sky-200 text-sky-800">Calculation</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border-b border-sky-300 p-2 font-mono">arr[0]</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2000</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2000 + (0 * 4)</td>
                    </tr>
                     <tr>
                        <td className="border-b border-sky-300 p-2 font-mono">arr[1]</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2004</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2000 + (1 * 4)</td>
                    </tr>
                     <tr>
                        <td className="border-b border-sky-300 p-2 font-mono">arr[2]</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2008</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2000 + (2 * 4)</td>
                    </tr>
                     <tr>
                        <td className="border-b border-sky-300 p-2 font-mono">arr[3]</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2012</td>
                        <td className="border-b border-sky-300 p-2 font-mono">2000 + (3 * 4)</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </ContentCard>
);

const CharacterArraysSection: React.FC = () => (
    <div>
    <ContentCard title="Character Arrays (Strings)">
        <p className="text-gray-700 leading-relaxed mb-4">
            In C, strings are simply arrays of characters. A special character, the <strong>null terminator</strong> (<code>'\0'</code>), is used to mark the end of the string. This is crucial for functions like <code>printf</code> or <code>strlen</code> to know where the string data stops.
        </p>
        <CodeBlock code={`// Initializing a character array with a string literal.\n// The null terminator is added automatically.\nchar myName[] = "Sheeraz";\n\n// This is equivalent to:\nchar myName_explicit[] = {'S', 'h', 'e', 'e', 'r', 'a', 'z', '\\0'};`} />
    </ContentCard>
     <ContentCard title="Accessing and Modifying Character Arrays">
        <p className="text-gray-700 leading-relaxed mb-4">
           Just like any other array, you can access and change individual characters using their index.
        </p>
        <CodeBlock code={`#include <stdio.h>\n\nint main() {\n  char greeting[] = "Hello!";\n  printf("Original: %s\\n", greeting);\n\n  // Change the first character\n  greeting[0] = 'J';\n  printf("Modified: %s\\n", greeting);\n\n  return 0;\n}\n\n// Output:\n// Original: Hello!\n// Modified: Jello!`} />
    </ContentCard>
    </div>
);


const ScansetsSection: React.FC = () => (
    <div>
        <ContentCard title="Scansets in scanf">
            <p className="text-gray-700 leading-relaxed mb-4">
                A scanset is a feature of the <code>scanf</code> function that allows you to specify a set of characters to read. It's defined by putting characters inside square brackets <code>[...]</code>.
            </p>
             <p className="text-gray-700 leading-relaxed mb-4">
                For example, <code>%[0-9]</code> will read only digits. <code>%[aeiou]</code> will read only lowercase vowels. The reading stops as soon as a character not in the scanset is encountered.
            </p>
            <CodeBlock code={`#include <stdio.h>\n\nint main() {\n  char word[20];\n  printf("Enter a string starting with vowels: ");\n\n  // Read only lowercase vowels\n  scanf("%[aeiou]", word);\n\n  printf("You entered: %s\\n", word);\n  return 0;\n}\n\n// If you input "aeioHELLO", the output will be:\n// You entered: aeio`} />
        </ContentCard>
        <ContentCard title="Negating a Scanset">
            <p className="text-gray-700 leading-relaxed mb-4">
                You can "negate" a scanset by putting a caret <code>^</code> as the first character inside the brackets. This tells <code>scanf</code> to read characters as long as they are <strong>not</strong> in the set.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
                This is extremely useful for reading a full line of text, including spaces. The scanset <code>%[^\n]</code> means "read everything until you find a newline character (<code>\n</code>)".
            </p>
            <CodeBlock code={`#include <stdio.h>\n\nint main() {\n  char sentence[100];\n  printf("Enter a sentence: ");\n\n  // Read everything until a newline is entered\n  // The space before % is important to consume any leading whitespace!\n  scanf(" %[^\n]", sentence);\n\n  printf("The sentence is: %s\\n", sentence);\n  return 0;\n}`} />
        </ContentCard>
    </div>
);

// --- Array Traversal Section ---

interface TraversalStep {
    line: number;
    arrayIndex: number;
    manipulation?: (data: any[], index: number) => any[];
    isFound?: boolean;
}

interface TraversalExample {
    id: string;
    title: string;
    type: '1D';
    isInputBased?: boolean;
    data: (string | number)[];
    code: (data: any[], aux?: any) => string[];
    steps: (data: any[], aux?: any) => TraversalStep[];
}

const traversalExamples: TraversalExample[] = [
    {
        id: '1d_num_sum', title: '1D: Sum of Numbers (Read-only)', type: '1D',
        data: [10, 20, 30, 40, 50],
        code: data => [
            `int arr[] = {${data.join(', ')}};`,
            `int n = ${data.length}, sum = 0;`,
            `for(int i = 0; i < n; i++) {`,
            `  sum += arr[i];`,
            `}`
        ],
        steps: data => data.map((_, i) => ({ line: 3, arrayIndex: i }))
    },
    {
        id: '1d_char_find', title: '1D: Find a Character (Read-only)', type: '1D',
        data: ['n', 'e', 'w', 'y', 'o', 'r', 'k'],
        code: data => [
            `char word[] = "${data.join('')}";`,
            `char target = 'y';`,
            `for(int i = 0; i < ${data.length}; i++) {`,
            `  if(word[i] == target) {`,
            `    // Found!`,
            `    break;`,
            `  }`,
            `}`
        ],
        steps: data => data.map((_, i) => ({ line: 3, arrayIndex: i }))
    },
    {
        id: '1d_num_multiply', title: '1D: Multiply Elements by 2', type: '1D',
        data: [5, 12, 8, 3, 10],
        code: data => [
            `float arr[] = {${data.join(', ')}};`,
            `int n = ${data.length};`,
            `for(int i = 0; i < n; i++) {`,
            `  arr[i] = arr[i] * 2;`,
            `}`
        ],
        steps: data => data.map((_, i) => ({
            line: 3, arrayIndex: i,
            manipulation: (d, idx) => {
                const newArr = [...d];
                newArr[idx] = (newArr[idx] as number) * 2;
                return newArr;
            }
        }))
    },
     {
        id: '1d_num_cumulative', title: '1D: Cumulative Sum', type: '1D',
        data: [10, 5, 8, 12, 5],
        code: data => [
            `int arr[] = {${data.join(', ')}};`,
            `int n = ${data.length};`,
            `for(int i = 1; i < n; i++) {`,
            `  arr[i] = arr[i] + arr[i - 1];`,
            `}`
        ],
        steps: data => Array.from({ length: data.length - 1 }).map((_, i) => ({
            line: 3, arrayIndex: i + 1,
            manipulation: (d, idx) => {
                const newArr = [...d];
                newArr[idx] = (newArr[idx] as number) + (newArr[idx - 1] as number);
                return newArr;
            }
        }))
    },
    {
        id: '1d_char_uppercase', title: '1D: Convert to Uppercase (Input)', type: '1D', isInputBased: true,
        data: ['h', 'e', 'l', 'l', 'o'],
        code: data => [
            `#include <ctype.h> // For toupper()`,
            `char str[] = "${data.join('')}";`,
            `int n = ${data.length};`,
            `for(int i = 0; i < n; i++) {`,
            `  str[i] = toupper(str[i]);`,
            `}`
        ],
        steps: data => data.map((_, i) => ({
            line: 4, arrayIndex: i,
            manipulation: (d, idx) => {
                const newArr = [...d];
                newArr[idx] = (newArr[idx] as string).toUpperCase();
                return newArr;
            }
        }))
    },
    {
        id: '1d_char_replace_vowel', title: '1D: Replace Vowels (Input)', type: '1D', isInputBased: true,
        data: ['p', 'r', 'o', 'g', 'r', 'a', 'm'],
        code: data => [
            `char str[] = "${data.join('')}";`,
            `for(int i = 0; str[i] != '\\0'; i++) {`,
            `  char ch = str[i];`,
            `  if (ch=='a' || ch=='e' || ch=='i' || ch=='o' || ch=='u') {`,
            `    str[i] = '*';`,
            `  }`,
            `}`
        ],
        steps: data => data.map((_, i) => ({
            line: 3, arrayIndex: i,
            manipulation: (d, idx) => {
                const newArr = [...d];
                const char = newArr[idx] as string;
                if ('aeiouAEIOU'.includes(char)) {
                    newArr[idx] = '*';
                }
                return newArr;
            }
        }))
    },
    {
        id: '1d_num_dowhile_double', title: '1D: Double Elements (do-while)', type: '1D',
        data: [1, 5, 3, 7, 2],
        code: data => [
            `int arr[] = {${data.join(', ')}};`,
            `int n = ${data.length};`,
            `int i = 0;`,
            `do {`,
            `  arr[i] = arr[i] * 2;`,
            `  i++;`,
            `} while(i < n);`
        ],
        steps: data => data.map((_, i) => ({
            line: 4, arrayIndex: i,
            manipulation: (d, idx) => {
                const newArr = [...d];
                newArr[idx] = (newArr[idx] as number) * 2;
                return newArr;
            }
        }))
    },
    {
        id: '1d_num_dowhile_oddzero', title: '1D: Set Odd Numbers to 0 (do-while)', type: '1D',
        data: [7, 4, 9, 2, 5],
        code: data => [
            `int arr[] = {${data.join(', ')}};`,
            `int n = ${data.length};`,
            `int i = 0;`,
            `do {`,
            `  if (arr[i] % 2 != 0) {`,
            `    arr[i] = 0;`,
            `  }`,
            `  i++;`,
            `} while(i < n);`
        ],
        steps: data => data.map((_, i) => ({
            line: 4, arrayIndex: i,
            manipulation: (d, idx) => {
                const newArr = [...d];
                if ((newArr[idx] as number) % 2 !== 0) {
                    newArr[idx] = 0;
                }
                return newArr;
            }
        }))
    },
    {
        id: '1d_char_dowhile_shift', title: '1D: Shift Characters (do-while)', type: '1D', isInputBased: true,
        data: ['c', 'o', 'd', 'e'],
        code: data => [
            `char str[] = "${data.join('')}";`,
            `int n = ${data.length};`,
            `int i = 0;`,
            `do {`,
            `  str[i] = str[i] + 1; // Shift to next char`,
            `  i++;`,
            `} while(i < n);`
        ],
        steps: data => data.map((_, i) => ({
            line: 4, arrayIndex: i,
            manipulation: (d, idx) => {
                const newArr = [...d];
                const charCode = (newArr[idx] as string).charCodeAt(0);
                newArr[idx] = String.fromCharCode(charCode + 1);
                return newArr;
            }
        }))
    },
    {
        id: '1d_num_linear_search', title: '1D: Linear Search (Input)', type: '1D',
        isInputBased: true,
        data: [4, 8, 15, 16, 23, 42],
        code: (data, target) => [
            `#include <stdbool.h>`,
            `int arr[] = {${data.join(', ')}};`,
            `int n = ${data.length};`,
            `int target = ${isNaN(target) ? '?' : target}; // Your input`,
            `int found_index = -1;`,
            `for(int i = 0; i < n; i++) {`,        // line 5
            `  if (arr[i] == target) {`,          // line 6
            `    found_index = i;`,              // line 7
            `    break;`,                         // line 8
            `  }`,
            `}`,
            `// Result: found_index will be the index or -1`,
        ],
        steps: (data, target) => {
            if (isNaN(target)) return [];
            const steps: TraversalStep[] = [];
            for (let i = 0; i < data.length; i++) {
                steps.push({ line: 5, arrayIndex: i });
                steps.push({ line: 6, arrayIndex: i });
                if (data[i] === target) {
                    steps.push({ line: 7, arrayIndex: i, isFound: true });
                    steps.push({ line: 8, arrayIndex: i });
                    return steps;
                }
            }
            return steps;
        },
    },
];

const ArrayTraversalSection: React.FC = () => {
    const [exampleId, setExampleId] = useState(traversalExamples[0].id);
    const [step, setStep] = useState(0);
    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
    const [manipulatedIndex, setManipulatedIndex] = useState<number | null>(null);
    const [foundIndex, setFoundIndex] = useState<number | null>(null);
    const [highlightLine, setHighlightLine] = useState<number | null>(null);
    const [isComplete, setIsComplete] = useState(false);
    
    const currentExample = useMemo(() => traversalExamples.find(ex => ex.id === exampleId)!, [exampleId]);
    
    const [visualizerData, setVisualizerData] = useState(currentExample.data);
    const [userInput, setUserInput] = useState(currentExample.data.join(''));
    const [searchValue, setSearchValue] = useState('16');

    const currentSteps = useMemo(() => {
        if (currentExample.id === '1d_num_linear_search') {
            return currentExample.steps(visualizerData, parseInt(searchValue, 10));
        }
        return currentExample.steps(visualizerData);
    }, [currentExample, visualizerData, searchValue]);
    
    const totalSteps = currentSteps.length;

    useEffect(() => {
        handleReset();
    }, [exampleId]);
    
    useEffect(() => {
        const isSearch = currentExample.id === '1d_num_linear_search';
        if (currentExample.isInputBased && !isSearch) {
            setVisualizerData(userInput.split(''));
        } else if (!isSearch) {
             setVisualizerData(currentExample.data);
        }
    }, [userInput, currentExample]);


    const handleNextStep = () => {
        if (isComplete) return;

        const currentStepInfo = currentSteps[step];
        
        if (currentStepInfo.manipulation) {
            setVisualizerData(currentStepInfo.manipulation(visualizerData, currentStepInfo.arrayIndex));
            setManipulatedIndex(currentStepInfo.arrayIndex);
            setTimeout(() => setManipulatedIndex(null), 500); // Duration of the flash animation
        }

        setHighlightIndex(currentStepInfo.arrayIndex);
        setHighlightLine(currentStepInfo.line);

        if (currentStepInfo.isFound) {
            setFoundIndex(currentStepInfo.arrayIndex);
            setIsComplete(true);
            return; // Stop stepping
        }

        const nextStep = step + 1;
        setStep(nextStep);
        if (nextStep >= totalSteps) {
            setIsComplete(true);
            setTimeout(() => {
                setHighlightIndex(null);
                 if (foundIndex === null && currentExample.id === '1d_num_linear_search') {
                    // Item not found, clear highlight
                 }
            }, 1000);
        }
    };

    const handleReset = () => {
        setStep(0);
        setHighlightIndex(null);
        setManipulatedIndex(null);
        setFoundIndex(null);
        setHighlightLine(null);
        setIsComplete(false);
        const isSearch = currentExample.id === '1d_num_linear_search';
        if (currentExample.isInputBased && !isSearch) {
             setVisualizerData(userInput.split(''));
        } else {
             setVisualizerData(currentExample.data);
        }
    };
    
    const handleSetInput = () => {
        if (userInput.trim() === '') {
            alert("Please enter some text.");
            return;
        }
        setVisualizerData(userInput.split(''));
        handleReset();
    };

    const isSearchExample = currentExample.id === '1d_num_linear_search';
    const isStringInputExample = currentExample.isInputBased && !isSearchExample;

    return (
        <ContentCard title="Interactive Array Traversal">
             <div className="mb-4">
                <label htmlFor="example-select" className="block text-sm font-medium text-gray-700 mb-1">Select Example:</label>
                <select id="example-select" value={exampleId} onChange={(e) => setExampleId(e.target.value)} className="w-full p-2 border border-sky-300 rounded-md">
                    {traversalExamples.map(ex => <option key={ex.id} value={ex.id}>{ex.title}</option>)}
                </select>
            </div>
            
            {isStringInputExample && (
                <div className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={userInput}
                        onChange={e => setUserInput(e.target.value)}
                        className="flex-grow p-2 border border-sky-300 rounded-md"
                        placeholder="Enter a string..."
                    />
                    <button onClick={handleSetInput} className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded">Set</button>
                </div>
            )}

            {isSearchExample && (
                 <div className="flex gap-2 mb-4 items-center">
                    <label htmlFor="search-input" className="font-medium text-gray-700">Value to find:</label>
                    <input
                        id="search-input"
                        type="number"
                        value={searchValue}
                        onChange={e => {
                            setSearchValue(e.target.value)
                            handleReset()
                        }}
                        className="p-2 border border-sky-300 rounded-md w-32"
                    />
                </div>
            )}
            
            <div className="flex justify-center my-6">
                <Array1DVisualizer 
                  array={visualizerData} 
                  highlightIndex={highlightIndex} 
                  manipulatedIndex={manipulatedIndex}
                  foundIndex={foundIndex}
                /> 
            </div>

             <div className="text-center mb-4">
                <button 
                    onClick={isComplete ? handleReset : handleNextStep} 
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg text-lg w-48 transition-all disabled:bg-gray-400"
                    disabled={isStringInputExample && userInput.length === 0}
                >
                    {isComplete ? 'Reset' : 'Reset'}
                </button>
                <p className="text-sm text-gray-600 mt-2">Step: {step} / {totalSteps}</p>
            </div>
            
            <CodeBlock code={currentExample.code(visualizerData, parseInt(searchValue, 10))} highlightLine={highlightLine} />
        </ContentCard>
    );
};

export default App;