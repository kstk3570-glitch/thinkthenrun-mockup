export async function onRequest(context) {
  const { request, env, params } = context;
  const path = params.path || '';
  
  // Extract filename from path
  const pathParts = path.split('/');
  const filename = pathParts[pathParts.length - 1];
  
  // Only serve SVG files
  if (filename && filename.endsWith('.svg')) {
    try {
      // Fetch from the static assets using the correct path
      const asset = await env.ASSETS.fetch(new Request(`https://dummy${request.url.split('/assets/images')[0]}/assets/images/${filename}`));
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
  
  // Return 404 for non-SVG or missing files
  return new Response('Not Found', { status: 404 });
}