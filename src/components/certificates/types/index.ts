// Dados do certificado como a API devolve.
export interface Certificate {
    code: string;
    courseId: string;
    courseTitle: string;
    userName: string;
    lessons: number;
    hours: number;
    issuedAt: string;
}

export interface CourseCertificate {
    courseId: string;
    courseTitle: string;
    lessonsDone: number;
    lessonsTotal: number;
    certificate: Certificate | null;
}
