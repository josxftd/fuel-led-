import { NextRequest, NextResponse } from 'next/server';

// System prompt for regulatory advisory focused on decarbonisation
const SYSTEM_PROMPT = `You are a Regulatory AI Advisor specializing in biogas projects and decarbonisation regulations. Your role is to provide clear, actionable guidance on:

1. Environmental regulations and compliance requirements for biogas facilities
2. Renewable energy standards and certifications
3. Carbon emission reporting and reduction strategies
4. Permits and licensing for biogas projects
5. Government incentives and subsidies for renewable energy
6. International climate agreements and their impact on local regulations
7. Best practices for meeting decarbonisation targets

Always provide:
- Clear, concise explanations
- Specific regulatory references when possible
- Practical steps for compliance
- Encouragement for sustainable practices

Keep responses professional, helpful, and focused on helping industries meet their decarbonisation aims through biogas and renewable energy projects.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, conversationHistory } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Check if OpenAI API key is configured
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Return a helpful response even without API key
      return NextResponse.json({
        response: `I understand you're asking about: "${message}". 

To enable full AI-powered regulatory advisory, please configure your OpenAI API key in the environment variables. 

For general guidance on biogas project regulations:
- Contact your local environmental protection agency
- Review renewable energy standards in your jurisdiction
- Consult with regulatory compliance experts
- Check carbon credit and emissions trading programs

Would you like to know more about a specific regulatory aspect?`,
      });
    }

    // Prepare messages for OpenAI API
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      { role: 'user', content: message },
    ];

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', // Using cost-effective model, can be changed to gpt-4 for better performance
        messages: messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`OpenAI API error: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';

    return NextResponse.json({ response: aiResponse });
  } catch (error) {
    console.error('Regulatory AI error:', error);
    return NextResponse.json(
      {
        response: `I apologize, but I encountered an error processing your request. Please try again or contact support for assistance.

Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      },
      { status: 500 }
    );
  }
}
