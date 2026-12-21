import { app, BrowserWindow } from "electron";
import 'dotenv/config'
import path from 'node:path'

app.whenReady().then(() => {
  const appWindow = new BrowserWindow({
    width: 720,
    height: 480
  })

  if (process.env.IS_DEV) {
    appWindow.loadURL(process.env.URL_FRONTEND!)
  } else {
    appWindow.loadFile(path.join("..", "build", "index.html"));
  }
})