const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('condeDos', {
  isElectron: true,
  listProfiles: () => ipcRenderer.invoke('profiles:list'),
  saveProfiles: (profiles) => ipcRenderer.invoke('profiles:save', profiles),
  listSessions: (profileId) => ipcRenderer.invoke('sessions:list', profileId),
  addSession: (profileId, session) =>
    ipcRenderer.invoke('sessions:add', profileId, session),
  saveSessions: (profileId, sessions) =>
    ipcRenderer.invoke('sessions:save', profileId, sessions),
  fetchFeed: (feedUrl) => ipcRenderer.invoke('news:fetchFeed', feedUrl),
  ollamaRequest: (method, path, body) =>
    ipcRenderer.invoke('ollama:request', method, path, body),
  ollamaEnsure: () => ipcRenderer.invoke('ollama:ensure'),
  getKeyboardLayout: () => ipcRenderer.invoke('keyboard:getLayout'),
});
