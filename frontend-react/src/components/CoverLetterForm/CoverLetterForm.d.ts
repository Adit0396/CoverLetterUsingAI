import React from "react";
interface CoverLetterFormProps {
    generateCoverLetter: (data: {
        jobDescription: string;
        recruiterName?: string;
        resumeFile: File;
        model: string;
    }) => Promise<void>;
    loading: boolean;
    error: string;
}
declare const CoverLetterForm: React.FC<CoverLetterFormProps>;
export default CoverLetterForm;
