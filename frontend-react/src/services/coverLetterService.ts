import axios from 'axios';

export interface CoverLetterResponse {
    coverLetterText: string;
    pdfBase64: string;
}

export const generateCoverLetterService = async (
    formData: FormData
): Promise<CoverLetterResponse> => {
    const API_URL = import.meta.env.VITE_API_URL;
    const response = await axios.post<CoverLetterResponse>(
        `${API_URL}/generate`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          withCredentials: true, // ✅ add this if backend has credentials: true
        }
      );      
    return response.data;
};
