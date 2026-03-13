import { useState } from 'react';

interface RAGConceptExplainerProps {
    isOpen: boolean;
    onClose: () => void;
}

const ragSteps = [
    {
        title: 'Data Ingestion',
        icon: '📄',
        description: 'The system reads official government scheme PDFs and extracts text content from them.',
        details: 'Even scanned documents are processed using OCR technology to ensure every detail is captured.'
    },
    {
        title: 'Vector Indexing',
        icon: '🧠',
        description: 'Extracted text is broken into small, meaningful chunks and indexed for fast retrieval.',
        details: 'This creates a "brain" of scheme knowledge that the AI can quickly search through.'
    },
    {
        title: 'Contextual Retrieval',
        icon: '🔍',
        description: 'When you ask a question, the system finds the most relevant chunks from the database.',
        details: 'This ensures the AI has the specific up-to-date facts before it tries to answer you.'
    },
    {
        title: 'AI Generation',
        icon: '🤖',
        description: 'An AI model combines your question with the retrieved facts to generate a precise answer.',
        details: 'The result is a helpful, accurate response that cites official government guidelines.'
    }
];

export default function RAGConceptExplainer({ isOpen, onClose }: RAGConceptExplainerProps) {
    const [activeStep, setActiveStep] = useState(0);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row border border-slate-200">
                {/* Sidebar Steps */}
                <div className="w-full md:w-80 bg-slate-50 border-r border-slate-100 p-8 flex flex-col">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900">How RAG Works</h2>
                        <p className="text-slate-500 text-sm">Retrieval-Augmented Generation</p>
                    </div>

                    <div className="flex-1 space-y-4">
                        {ragSteps.map((step, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveStep(index)}
                                className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center gap-4 ${activeStep === index
                                    ? 'bg-white shadow-md border border-slate-200 text-blue-600'
                                    : 'text-slate-500 hover:bg-slate-100'
                                    }`}
                            >
                                <span className="text-2xl">{step.icon}</span>
                                <span className="font-semibold">{step.title}</span>
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={onClose}
                        className="mt-8 w-full py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors"
                    >
                        Close Explorer
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-8 md:p-12 bg-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>

                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center text-5xl shadow-xl shadow-blue-200 mb-8 animate-bounce delay-100">
                            {ragSteps[activeStep].icon}
                        </div>

                        <h3 className="text-3xl font-bold text-slate-900 mb-4">{ragSteps[activeStep].title}</h3>
                        <p className="text-xl text-slate-600 mb-8 max-w-lg mx-auto">
                            {ragSteps[activeStep].description}
                        </p>

                        <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl max-w-md w-full">
                            <p className="text-sm text-slate-500 italic">
                                {ragSteps[activeStep].details}
                            </p>
                        </div>

                        {/* Stepper Dots */}
                        <div className="flex gap-2 mt-12">
                            {ragSteps.map((_, index) => (
                                <div
                                    key={index}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${activeStep === index ? 'w-8 bg-blue-500' : 'bg-slate-200'
                                        }`}
                                ></div>
                            ))}
                        </div>

                        <div className="mt-8 flex gap-4">
                            <button
                                disabled={activeStep === 0}
                                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                                className={`px-6 py-2 rounded-lg font-semibold transition-all ${activeStep === 0 ? 'text-slate-200 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'
                                    }`}
                            >
                                ← Previous
                            </button>
                            <button
                                disabled={activeStep === ragSteps.length - 1}
                                onClick={() => setActiveStep(Math.min(ragSteps.length - 1, activeStep + 1))}
                                className={`px-8 py-2 rounded-lg font-bold text-white transition-all ${activeStep === ragSteps.length - 1
                                    ? 'bg-slate-200 cursor-not-allowed'
                                    : 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-200'
                                    }`}
                            >
                                {activeStep === ragSteps.length - 1 ? 'End of Journey' : 'Next Step →'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
