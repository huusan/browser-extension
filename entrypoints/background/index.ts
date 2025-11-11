import { RPCHandler } from '@orpc/server/message-port'
import { router } from './routers'

const handler = new RPCHandler(router)

export default defineBackground(() => {
  browser.runtime.onConnect.addListener((port) => {
    handler.upgrade(port)

    browser.webRequest?.onBeforeRequest.addListener(
      (details) => {
        port.postMessage({ type: 'requestList', details })
        return { cancel: false }
      },
      {
        urls: ['<all_urls>'],
      }
    )
  })
})
