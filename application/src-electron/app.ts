import { app, BrowserWindow } from "electron";
import 'dotenv/config'
import path from 'node:path'

app.whenReady().then(() => {
  const appWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    title: "Inkstain",
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: 'rgba(0, 0, 0, 0)',
      symbolColor: '#ffffff',
      height: 36,
    }
  })

  if (process.env.IS_DEV) {
    appWindow.loadURL(process.env.URL_FRONTEND!)
  } else {
    appWindow.loadFile(path.join("..", "build", "index.html"));
  }
})