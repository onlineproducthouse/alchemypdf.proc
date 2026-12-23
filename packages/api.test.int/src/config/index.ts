import * as dotenv from "dotenv"
import path from "path"
import { config } from "@alchemypdf.proc/config"

dotenv.config({ path: path.join(path.dirname + "./.env") })

export const getConfig = () => config({
  apiKey: process.env.ALCHEMYPDF_PROC_API_KEY || '',
  apiUrl: process.env.ALCHEMYPDF_API_URL || '',
  apiBasePath: process.env.ALCHEMYPDF_API_BASEPATH || '/api/v1',
  overrideCallback: process.env.ALCHEMYPDF_OVERRIDE_CALLBACK === "true",
})