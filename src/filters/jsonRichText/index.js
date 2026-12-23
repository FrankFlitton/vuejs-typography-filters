export const jsonRichText = (Vue) => {
  Vue.filter('typoJsonRichText', (value) => {
    if (!value) return
    return typoJsonRichText(value)
  })

  Vue.prototype.$typoJsonRichText = (value) => {
    return typoJsonRichText(value)
  }

  // Original name, kept for backwards compatibility
  Vue.prototype.$jsonRichText = Vue.prototype.$typoJsonRichText

  function typoJsonRichText (value) {
    return decodeURIComponent(
      value
        .replace(/\s([^\s<]+)\s*$/, '\u00A0$1')
        .replace(/\+/g, '%20')
        .trim() + ''
    )
  }
}
