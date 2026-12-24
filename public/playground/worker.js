// Runs one program away from the page, so that the page never freezes
self.onmessage = async ({ data }) => {
  const output = []
  const errors = []
  try {
    importScripts(`${data.language}.js`)
    const language = await self.createLanguage({
      print: (line) => output.push(line),
      printErr: (line) => errors.push(line),
    })
    language.FS.writeFile('/program', data.code)
    language.ccall('start', 'number', ['string'], [['/program', ...data.options].join('\n')])
    self.postMessage({ output: output.join('\n'), errors: errors.join('\n') })
  } catch (error) {
    self.postMessage({ output: output.join('\n'), errors: `The language could not start. ${error}` })
  }
}
