// tsx 4.x calls os.userInfo() to name its temporary directory on Windows.
// In restricted environments that native lookup can fail with
// uv_os_get_passwd/ENOMEM, so provide the username from the environment.
if (process.platform === 'win32') {
  // Port 3000 is already used in this Windows environment. Keep an explicit
  // PORT override available while choosing a free project dev default.
  process.env.PORT ||= '3100'

  const path = require('node:path')
  const preloadPath = path.join(__dirname, 'tsx-windows-shim.cjs').replace(/\\/g, '/')
  const preload = `--require="${preloadPath}"`
  if (!process.env.NODE_OPTIONS?.includes(preload)) {
    process.env.NODE_OPTIONS = [process.env.NODE_OPTIONS, preload].filter(Boolean).join(' ')
  }

  const os = require('node:os')
  os.userInfo = () => ({
    uid: -1,
    gid: -1,
    username: process.env.USERNAME || 'windows-user',
    homedir: process.env.USERPROFILE || os.homedir(),
    shell: process.env.COMSPEC || null
  })
}
