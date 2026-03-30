import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { totalValue, stocks, bonds, cash, realEstate, crypto, risk, age, goal } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'OPENAI_API_KEY is not configured' }, { status: 500 });

    const total = parseFloat(totalValue) || 0;
    const stocksPct = total ? ((parseFloat(stocks) || 0) / total * 100).toFixed(1) : '0';
    const bondsPct = total ? ((parseFloat(bonds) || 0) / total * 100).toFixed(1) : '0';
    const cashPct = total ? ((parseFloat(cash) || 0) / total * 100).toFixed(1) : '0';
    const rePct = total ? ((parseFloat(realEstate) || 0) / total * 100).toFixed(1) : '0';
    const cryptoPct = total ? ((parseFloat(crypto) || 0) / total * 100).toFixed(1) : '0';

    const prompt = `You are an expert investment advisor and portfolio manager. Analyze the following portfolio and provide a rebalancing strategy:

**Current Portfolio ($ ${totalValue || 0})**
- Stocks: $${stocks || 0} (${stocksPct}%)
- Bonds: $${bonds || 0} (${bondsPct}%)
- Cash: $${cash || 0} (${cashPct}%)
- Real Estate: $${realEstate || 0} (${rePct}%)
- Crypto: $${crypto || 0} (${cryptoPct}%)

**Investor Profile**
- Age: ${age || 'Not provided'}
- Risk Tolerance: ${risk}
- Goal: ${goal || 'Not specified'}

Generate a comprehensive analysis in markdown format:

1. **Current Allocation Assessment** — How does the current allocation compare to recommended targets for their risk profile?
2. **Asset Allocation Targets** — Recommended percentages for each asset class based on age and risk tolerance
3. **Rebalancing Strategy** — Specific buy/sell recommendations to reach target allocation
4. **Risk Analysis** — Key risks in the current portfolio and how to mitigate them
5. **Sector Diversification** —提醒 diversification across sectors if stocks占比 high
6. **Tax-Loss Harvesting Opportunities** — If any positions show losses worth harvesting
7. **Emergency Fund Check** — Is cash allocation sufficient for 3-6 months expenses?
8. **Action Plan** — Step-by-step rebalancing recommendations with priority ordering

Be specific with dollar amounts and percentages. Provide practical, actionable advice.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'API request failed');
    return NextResponse.json({ result: data.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
