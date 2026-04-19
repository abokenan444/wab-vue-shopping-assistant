// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Powered by WAB — Web Agent Bridge v2.5
// https://www.webagentbridge.com | @wab/sdk
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { ref, readonly } from 'vue';

const WAB_API = 'https://api.webagentbridge.com/v1';

export function useWABDeals(apiKey: string) {
  const deals = ref<any>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function searchDeals(query: string, minFairness = 70) {
    loading.value = true;
    error.value = null;
    try {
      const res = await fetch(`${WAB_API}/deals/search`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'X-WAB-SDK': '2.5.0',
        },
        body: JSON.stringify({ query, min_fairness: minFairness }),
      });
      deals.value = await res.json();
    } catch (e: any) {
      error.value = e.message;
    } finally {
      loading.value = false;
    }
  }

  return { deals: readonly(deals), loading: readonly(loading), error: readonly(error), searchDeals };
}

export function useWABAgent(apiKey: string) {
  const response = ref<string>('');
  const thinking = ref(false);

  async function ask(query: string) {
    thinking.value = true;
    const res = await fetch(`${WAB_API}/agent/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'X-WAB-SDK': '2.5.0',
      },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    response.value = data.response;
    thinking.value = false;
    return data;
  }

  return { response: readonly(response), thinking: readonly(thinking), ask };
}
