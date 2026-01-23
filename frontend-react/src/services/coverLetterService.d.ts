export interface CoverLetterResponse {
    coverLetterText: string;
    pdfBase64: string;
}
export declare const generateCoverLetterService: (formData: FormData) => Promise<CoverLetterResponse>;
