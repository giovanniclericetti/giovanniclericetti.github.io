<script>
// Render translated copy with **bold** markers, without injecting HTML.
export default {
  name: 'RichText',
  props: { text: { type: String, default: '' } },
  render(h) {
    const parts = (this.$t(this.text) || '').split('**')
    return h('span', parts.map((part, index) => (index % 2 ? h('strong', part) : part)))
  },
}
</script>

<style scoped>
strong { font-weight: 600; }
</style>
