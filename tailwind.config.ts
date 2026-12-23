import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: 'class',
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        amazon: {
          navy: '#131921',
          navyLight: '#232F3E',
          navyFooter: '#131A22',
          orange: '#FF9900',
          orangeDark: '#E47911',
          yellow: '#FFD814',
          yellowHover: '#F7CA00',
          amber: '#FFA41C',
          amberHover: '#FA8900',
          link: '#007185',
          linkHover: '#C7511F',
          deal: '#CC0C39',
          prime: '#00A8E1',
          bg: '#E3E6E6',
          text: '#0F1111',
          muted: '#565959',
          border: '#D5D9D9',
          green: '#007600'
        }
      }
    }
  }
}
