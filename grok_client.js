/**
 * xAI Grok API Integration Module (WIP)
 * Handles structured narrative generation and state delta parsing.
 */

export class GrokNarrativeClient {
  constructor(apiKey, model = 'grok-beta') {
    this.apiKey = apiKey;
    this.model = model;
    this.endpoint = 'https://api.x.ai/v1/chat/completions';
    this.conversationHistory = [];
  }

  setSystemPrompt(promptText) {
    this.conversationHistory = [
      { role: 'system', content: promptText }
    ];
  }

  async sendTurn(playerAction, currentState) {
    if (!this.apiKey || this.apiKey === 'YOUR_XAI_API_KEY') {
      throw new Error('Missing xAI API Key. Waiting for Grok Builders access.');
    }

    const payloadContext = JSON.stringify({
      state: currentState,
      action: playerAction
    });

    this.conversationHistory.push({ role: 'user', content: payloadContext });

    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: this.model,
        messages: this.conversationHistory,
        temperature: 0.75,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw new Error(`xAI API Error: ${response.status}`);
    }

    const data = await response.json();
    const assistantReply = data.choices[0].message.content;
    this.conversationHistory.push({ role: 'assistant', content: assistantReply });

    return JSON.parse(assistantReply);
  }
}
