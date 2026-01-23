interface GenerateParams {
    jobDescription: string;
    recruiterName?: string;
    resumeFile: File;
    model: string;
}
export declare const useCoverLetter: () => {
    coverLetterText: string;
    pdfBase64: string;
    loading: boolean;
    error: string;
    generateCoverLetter: (data: GenerateParams) => Promise<void>;
};
export {};
