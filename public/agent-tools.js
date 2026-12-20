/* Public, read-only WebMCP tools. Independent of React hydration. */
(() => {
  const context = document.modelContext || navigator.modelContext;
  if (typeof context?.registerTool !== 'function') return;
  const controller = new AbortController();
  const tools = [
    { name: 'read_aarysoft_homepage', description: 'Read the public company overview and contact details in Markdown.', path: '/index.md' },
    { name: 'discover_aarysoft_resources', description: 'Discover public service pages and agent resources.', path: '/llms.txt' },
  ];
  for (const { name, description, path } of tools) {
    try {
      Promise.resolve(context.registerTool({
        name,
        description,
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        annotations: { readOnlyHint: true, consequentialHint: false, untrustedContentHint: false },
        async execute(_input, options = {}) {
          const response = await fetch(path, { credentials: 'omit', signal: options.signal });
          if (!response.ok) return { error: 'Public resource unavailable', status: response.status };
          return response.text();
        },
      }, { signal: controller.signal })).catch(error => console.warn('WebMCP registration failed:', name, error.name));
    } catch (error) {
      console.warn('WebMCP registration failed:', name, error.name);
    }
  }
  window.addEventListener('pagehide', event => {
    if (!event.persisted) controller.abort();
  });
})();
