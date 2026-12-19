import { readFileSync, writeFileSync } from 'node:fs'
const read = (path) => readFileSync(path, 'utf8')
const html = read('dist/index.html')
const js = read('dist/' + html.match(/src="\.?\/?(assets\/[^"]+\.js)"/)[1])
const css = read('dist/' + html.match(/href="\.?\/?(assets\/[^"]+\.css)"/)[1])
const result = html
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(
    '</body>',
    () => '<script type="module">' + js.replaceAll('</script>', '<\\/script>') + '</script></body>',
  )
const licenses = ['three', 'cannon-es']
  .map((name) => name + '\n' + read('node_modules/' + name + '/LICENSE'))
  .join('\n')
writeFileSync('江南大学-开放世界.html', result + '\n<!--\n' + licenses + '\n-->')
writeFileSync('dist/LICENSE.txt', licenses)
