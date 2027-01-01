export async function onRequest(context) {
  const { request, env, params } = context;
  const path = params.path || '';
  
  // Map of allowed SVG files
  const allowedFiles = {
    'midjourney.svg': true,
    'dalle3.svg': true,
    'comfyui.svg': true,
    'agent.svg': true,
    'coding.svg': true,
    'design.svg': true,
    'graphics-3d.svg': true,
    'image.svg': true,
    'infra.svg': true,
    'llm.svg': true,
    'productivity.svg': true,
    'specialized.svg': true,
    'video.svg': true,
    'voice.svg': true,
    'workflow.svg': true,
    'writing.svg': true,
    'generic-agent.svg': true,
    'generic-business.svg': true,
    'generic-content.svg': true,
    'generic-data.svg': true,
    'generic-dev.svg': true,
    'ai-graphics-3d-comparison.svg': true,
    'midjourney.svg': true,
    'dalle3.svg': true,
    'comfyui.svg': true,
    'ai-graphics-3d-comparison.svg': true,
  };
  
  // Extract filename from path
  const pathParts = path.split('/');
  const filename = pathParts[pathParts.length - 1];
  
  if (filename && allowedFiles[filename]) {
    try {
      // Serve the static file from the assets/images directory
      const asset = await env.ASSETS.fetch(new Request(`https://${request.headers.get('host')}/assets/images/${filename}`));
      if (asset.ok) {
        const content = await asset.arrayBuffer();
        return new Response(content, {
          headers: {
            'Content-Type': 'image/svg+xml',
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        });
      }
    } catch (e) {
      console.error('Error serving static file:', e);
    }
  }
  
  // Fallback to SPA
  return env.ASSETS.fetch(request);
}