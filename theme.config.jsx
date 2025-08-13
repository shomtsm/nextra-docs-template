const config = {
  logo: <span>The Art of Focus</span>,
  project: {
    link: 'https://github.com/your-username/the-art-of-focus'
  },
  docsRepositoryBase: 'https://github.com/your-username/the-art-of-focus',
  footer: {
    text: 'The Art of Focus © 2024'
  },
  useNextSeoProps() {
    return {
      titleTemplate: '%s – The Art of Focus'
    }
  }
}

export default config
