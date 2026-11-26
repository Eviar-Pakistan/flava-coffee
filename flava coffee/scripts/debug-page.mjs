const ws = new WebSocket(
  'ws://127.0.0.1:9222/devtools/page/DAF7E3537B67F88E70693233FEC65BD8',
)
let id = 0
const pending = new Map()

function send(method, params = {}) {
  const msgId = ++id
  return new Promise((resolve) => {
    pending.set(msgId, resolve)
    ws.send(JSON.stringify({ id: msgId, method, params }))
  })
}

ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data)
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg)
    pending.delete(msg.id)
    return
  }
  if (
    msg.method === 'Runtime.exceptionThrown' ||
    msg.method === 'Runtime.consoleAPICalled' ||
    msg.method === 'Log.entryAdded'
  ) {
    console.log('EVENT', msg.method, JSON.stringify(msg.params).slice(0, 2500))
  }
})

ws.addEventListener('open', async () => {
  await send('Runtime.enable')
  await send('Log.enable')
  await send('Page.reload', { ignoreCache: true })
  await new Promise((resolve) => setTimeout(resolve, 3000))
  const text = await send('Runtime.evaluate', {
    expression: 'document.body ? document.body.innerText.slice(0, 800) : "no body"',
    returnByValue: true,
  })
  console.log('TEXT', text.result?.result?.value)
  const root = await send('Runtime.evaluate', {
    expression:
      'document.getElementById("root") ? document.getElementById("root").innerHTML.slice(0, 400) : "missing root"',
    returnByValue: true,
  })
  console.log('ROOT', root.result?.result?.value)
  ws.close()
  process.exit(0)
})
