// Tipos da tela do Tutor Codly: o material do curso e as mensagens da conversa.
export interface TutorChunk {
    lessonId: string;
    title: string;
    text: string;
}

export interface TutorKnowledge {
    courseId: string;
    courseName: string;
    chunks: TutorChunk[];
}

export interface TutorMessage {
    id: string;
    from: "user" | "tutor";
    text: string;
}
