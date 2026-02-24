import {app, BrowserWindow} from"electron";
import path from "path";
import { fileURLToPath } from "url";

const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
    });
    win.loadFile(path.join(_dirname, "dist","index.html"));
    win.webContents.openDevTools();
}

app.whenReady().then(createWindow);
