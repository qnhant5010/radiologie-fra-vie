type TermCategory = string;

type VocabularyTerm = {
    group: 'Spécialisé' | 'Vie quotidienne';
    category: TermCategory;
    french: string;
    vietnamese: string;
    example: string;
};

type ReportRegion = string;
type ReportContext = string;
type ReportTemplate = {
    region: ReportRegion;
    context: ReportContext;
    content: string;
};
type ReportTemplates = ReportTemplate[];

type RadiologieData = {
    terms: VocabularyTerm[];
    termCategories: TermCategory[];
    reports: ReportTemplates;
};

type RadiologieState = {
    favorites: number[];
    known: number[];
    card: number;
};

type RadiologieApp = {
    terms: VocabularyTerm[];
    termCategories: TermCategory[];
    reports: ReportTemplates;
    state: RadiologieState;
    getElement(id: string): HTMLElement;
    save(): void;
    updateStats(): void;
    speak(text: string): void;
};

type RadiologieFeature = {
    init(app: RadiologieApp): void;
    render?(app: RadiologieApp): void;
    handleAction?(action: string, button: HTMLButtonElement, app: RadiologieApp): boolean;
    onPage?(page: string, app: RadiologieApp): void;
};

interface Window {
    RadiologieData: RadiologieData;
    RadiologieFeatures: Record<string, RadiologieFeature>;
}