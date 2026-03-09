import * as puppeteer from "puppeteer"
import { PuppeteerToPdfRequest, PuppeteerToPdfResponse } from "@alchemypdf.proc/contracts"
import { IPuppeteerUtil } from "../interface"

export default async function PuppeteerUtil(): Promise<IPuppeteerUtil> {
  // setup browser
  const _launchBrowser = async (): Promise<puppeteer.Browser> => await puppeteer.launch({
    headless: "shell",
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
    ],
    executablePath: '/usr/bin/chromium', // '/usr/bin/chromium',
    timeout: 0,
    protocolTimeout: 300000,
  })

  let _browser: puppeteer.Browser = await _launchBrowser()

  const _getBrowser = async (): Promise<puppeteer.BrowserContext> => {
    if (!!_browser)
      return await _browser.createBrowserContext()

    _browser = await _launchBrowser()
    return _browser.createBrowserContext()
  }

  const convertHtmlToPdf = async (payload: PuppeteerToPdfRequest): Promise<PuppeteerToPdfResponse> => {
    try {
      const _browser = await _getBrowser()
      const page = await _browser.newPage()
      await page.setContent(payload.htmlText, { waitUntil: 'networkidle2' })

      const rawPdf = await page.pdf({
        timeout: 0,
        format: 'A4',
        scale: 0.7,
        margin: {
          bottom: "8mm",
          top: "8mm",
          left: "8mm",
          right: "8mm",
        },
      })

      await _browser.close()

      return { base64: Buffer.from(rawPdf.buffer).toString('base64') }
    } catch (error) {
      throw error
    }
  }

  return {
    convertHtmlToPdf,
  }
}