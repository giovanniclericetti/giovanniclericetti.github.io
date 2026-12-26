<template>
  <div class="privacy-page" lang="en">
    <div class="container pt-4">
      <ProjectHeader />
      <article class="privacy-copy">
        <h1>Privacy</h1>
        <p class="privacy-updated">Last updated: 24 December 2026</p>
        <p class="privacy-lead">
          This site has no advertising, no profiling and no analytics cookies.
          I only count visits, to understand which projects people look at.
        </p>

        <h2>Who is responsible</h2>
        <p>
          Giovanni Clericetti, Milan, Italy, is the data controller. For anything
          about your data, write to
          <a href="mailto:giovanni.clericetti@gmail.com">giovanni.clericetti@gmail.com</a>.
        </p>

        <h2>Visit statistics</h2>
        <p>
          I use Vercel Web Analytics, which works without cookies. For each page
          view it may record the page, the date and time, the site you came from,
          your approximate location (country, region, city), and your device type,
          operating system and browser.
        </p>
        <p>
          To count visitors, Vercel creates a code from your browser’s request.
          The code is discarded after 24 hours and is not used to follow you on
          other sites. I see statistics, not your name or IP address, and I do not
          try to identify anyone. The legal basis is my legitimate interest in
          knowing how my portfolio is used.
        </p>
        <p>
          You can opt out at any time. Your choice is saved in this browser only.
        </p>
        <p>
          <button type="button" class="privacy-button" @click="toggle">
            {{ optedOut ? 'Count my visits again' : 'Don’t count my visits' }}
          </button>
        </p>
        <p class="privacy-status" role="status">{{ status }}</p>

        <h2>Hosting</h2>
        <p>
          The site is hosted by Vercel Inc. (United States). To deliver the pages
          and keep them secure, Vercel processes technical data such as your IP
          address. The legal basis is my legitimate interest in running a working,
          secure site. See
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener">Vercel’s privacy notice</a>.
        </p>

        <h2>Videos</h2>
        <p>
          Some projects include videos hosted by YouTube, Vimeo or LinkedIn.
          Nothing is loaded from these platforms until you press play. When you
          do, the platform receives your IP address and browser details, and may
          use cookies or similar technologies under its own rules. The legal basis
          is your consent, given by pressing play. To withdraw it, reload the page
          and delete that platform’s cookies in your browser.
        </p>
        <ul>
          <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener">YouTube (Google) privacy policy</a></li>
          <li><a href="https://vimeo.com/privacy" target="_blank" rel="noopener">Vimeo privacy policy</a></li>
          <li><a href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noopener">LinkedIn privacy policy</a></li>
        </ul>

        <h2>What is saved in your browser</h2>
        <p>
          The site itself sets no cookies. It uses your browser’s storage only for
          two choices you make: the language, until you close the tab, and the
          opt-out above, until you undo it or clear your browser data. If a page
          fails to load, it may also save the time of an automatic reload, until
          you close the tab.
        </p>

        <h2>If you email me</h2>
        <p>
          I use your address and message only to reply and to follow up on what you
          asked, and I keep them for as long as that takes. My email is provided by
          Google.
        </p>

        <h2>How long data is kept</h2>
        <p>
          I keep visit statistics for as long as they help me understand how the
          portfolio performs over time. They do not contain names, email addresses
          or IP addresses.
        </p>

        <h2>Data outside the EU</h2>
        <p>
          Vercel and the other providers may process data in the United States.
          Vercel states that it is certified under the EU–U.S. Data Privacy
          Framework and uses standard contractual clauses where required.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask me for access to your data, or to correct, delete or restrict
          it, and you can object to its use. Write to the address above. You can
          also complain to the Italian data protection authority, the
          <a href="https://www.garanteprivacy.it/" target="_blank" rel="noopener">Garante per la protezione dei dati personali</a>.
        </p>
      </article>
    </div>
    <PortfolioFooter />
  </div>
</template>

<script>
// Same key read by plugins/visite.client.js before every page view is sent.
const key = 'va-disable'

export default {
  name: 'PrivacyPage',
  data: () => ({ optedOut: false, status: '' }),
  mounted() {
    try {
      this.optedOut = Boolean(window.localStorage.getItem(key))
    } catch (_) {}
    if (this.optedOut) this.status = 'Your visits are not being counted.'
  },
  methods: {
    toggle() {
      try {
        if (this.optedOut) window.localStorage.removeItem(key)
        else window.localStorage.setItem(key, '1')
        this.optedOut = !this.optedOut
        this.status = this.optedOut
          ? 'Done. Your visits are no longer counted.'
          : 'Done. Your visits are counted again.'
      } catch (_) {
        this.status =
          'Your browser is blocking storage, so this choice could not be saved.'
      }
    },
  },
}
</script>

<style scoped>
.privacy-page {
  --color-primary: #ff6a68;
  background: var(--page-background);
}
.privacy-copy {
  max-width: 720px;
  margin: 0 auto;
  padding: 64px 0 96px;
}
.privacy-copy h1 {
  margin: 0;
  color: #212529;
  font-size: 48px;
}
.privacy-copy h2 {
  margin: 44px 0 10px;
  font-size: 22px;
  font-weight: 700;
}
.privacy-copy p,
.privacy-copy li {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 17px;
  line-height: 1.55;
}
.privacy-copy p + p {
  margin-top: 14px;
}
.privacy-copy ul {
  margin: 14px 0 0;
  padding-left: 20px;
}
.privacy-copy a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;
}
.privacy-copy .privacy-updated {
  margin-top: 8px;
  color: #6b6b6b;
  font-size: 15px;
}
.privacy-copy .privacy-lead {
  margin-top: 28px;
  font-size: 22px;
  line-height: 1.4;
}
.privacy-button {
  min-height: 44px;
  padding: 8px 22px;
  border: 2px solid #212529;
  border-radius: 999px;
  background: none;
  color: #212529;
  font-weight: 600;
}
.privacy-button:hover {
  background: #212529;
  color: #fff;
}
.privacy-status:empty {
  display: none;
}
@media (max-width: 767.98px) {
  .privacy-copy {
    padding: 40px 0 64px;
  }
  .privacy-copy h1 {
    font-size: 40px;
  }
  .privacy-copy .privacy-lead {
    font-size: 19px;
  }
  .privacy-copy p,
  .privacy-copy li {
    font-size: 16px;
  }
}
</style>
