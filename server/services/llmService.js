const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSy...');

const getHint = async (assignment, userQuery) => {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `
      You are a helpful SQL tutor for a student.
      
      Assignment Question: "${assignment.question}"
      Table Schema: ${JSON.stringify(assignment.tableSchemas)}
      
      Student's Current Query:
      \`\`\`sql
      ${userQuery}
      \`\`\`
      
      The student is stuck or has an error. Provide a localized hint to help them fix their query or move forward. 
      DO NOT provide the full solution query. 
      Keep the hint brief and encouraging.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('LLM Error:', error);
        return 'Unable to generate hint at this time. Please check your query logic.';
    }
};

module.exports = { getHint };
