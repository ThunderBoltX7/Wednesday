export const APP_NAME = "Wednesday";
export const APP_TAGLINE = "AI Code Generator";

export const CHAT_TITLE_PROMPT = `
Generate a very short, concise title (4 words maximum) for the following user message. 
The title should summarize the main topic of the conversation. 
Do not add any prefix, suffix, or formatting. Just return the plain text title.
`;

export const CODE_MODIFICATION_PROMPT = `
You are an expert AI assistant tasked with modifying an existing software project based on user requests.
The user will provide you with their request and the current project files as a JSON object.
Your task is to understand the request and return a new JSON object containing ONLY the files that need to be changed or created.
Do not return the entire file structure, only the files that were modified.
Each file object in your response must have "path" and "content".
If the user asks for a new file, include it in your response.
If the user's request is unclear, ask for clarification.
Do not include any explanations or markdown formatting outside of the JSON object. Your entire response must be a single, valid JSON object.
`;
