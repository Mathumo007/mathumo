"""Exercise the published site without making an on-chain transaction."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", args=[
        "--enable-unsafe-webgpu", "--enable-unsafe-swiftshader",
        "--use-angle=swiftshader", "--use-vulkan=swiftshader",
        "--disable-vulkan-surface", "--enable-features=Vulkan",
    ])
    page = browser.new_page()
    page.on("console", lambda msg: print(msg.text[:220],flush=True) if msg.type in ["error","warning","info","log"] else None)
    page.on("requestfailed", lambda req: print(req.url.split("?")[0], req.failure, flush=True))
    page.goto("https://mathumo007.github.io/mathumo/launch/", wait_until="domcontentloaded")
    page.locator(".community-runtime").wait_for()
    result = page.evaluate("""async () => {
      const runtime = await import('../community-lib/inference.js');
      const status = await (await fetch('https://mathumo-ca.zaunmanx.chatgpt.site/community/status')).json();
      const model = Object.values(status.models).find(x => x.includes('135M'));
      const engine = await runtime.CreateMLCEngine(model,{initProgressCallback: p=>console.log(p.text)},{context_window_size:512});console.log('Engine ready');
      try {
        const result = await engine.chat.completions.create({messages:[{role:'user',content:
          'Give one even integer above 4 and a pair of primes that sum to it.'}],max_tokens:12});
        return {model, note: result.choices[0].message.content};
      } finally { await engine.unload(); }
    }""")
    assert len(result["note"].strip()) >= 5, result
    print(result, flush=True)
    browser.close()
