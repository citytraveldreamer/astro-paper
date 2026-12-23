export async function onRequest(context) {
  const url = new URL(context.request.url);

  // 當訪客打開 work.citytraveldreamer.com 根路徑時，直接回傳 /work 頁面內容
  if (url.hostname === 'work.citytraveldreamer.com') {
    const targetUrl = new URL('/work', url.origin);
    return context.env.ASSETS.fetch(targetUrl);
  }

  // 其他網域（如 new.citytraveldreamer.com）照常顯示原本的部落格首頁
  return context.next();
}
