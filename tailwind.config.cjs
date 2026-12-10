module.exports = {
  content: ['./index.html', './privacy.html', './terms.html', './about.html', './src/**/*.{js,ts,html}'],
  theme: {
    extend: {
      colors: {
        primary: '#D4AF37', 'on-primary': '#0B0B0D', 'gold-light': '#F5D27A',
        'gold-mid': '#D4AF37', 'gold-deep': '#9E6E1E', 'gold-border': '#D4AF37',
        surface: '#0B0B0D', 'on-surface': '#F5F5F7', 'surface-container': '#141317',
        'on-surface-container': '#F5F5F7', 'surface-container-high': '#1C1A21',
        'on-surface-muted': '#9E9EA7', outline: '#3A3528',
      },
      borderRadius: { sm: '8px', DEFAULT: '12px', md: '16px', lg: '22px', xl: '28px', full: '9999px' },
      spacing: { 'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px', 'gutter-lg': '24px', 'gutter-xl': '32px', section: '80px', 'page-margin': '32px' },
      fontFamily: { display: ['Plus Jakarta Sans', 'sans-serif'], headline: ['Plus Jakarta Sans', 'sans-serif'], title: ['Plus Jakarta Sans', 'sans-serif'], body: ['Inter', 'sans-serif'], label: ['Inter', 'sans-serif'] },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '62px', letterSpacing: '-1.4px', fontWeight: '800' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.8px', fontWeight: '800' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.7px', fontWeight: '700' }],
        'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.4px', fontWeight: '700' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '700' }],
        'title-md': ['18px', { lineHeight: '26px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '27px' }], 'body-md': ['15px', { lineHeight: '24px' }], 'body-sm': ['13px', { lineHeight: '20px' }],
        'label-lg': ['15px', { lineHeight: '20px', fontWeight: '700' }], 'label-md': ['13px', { lineHeight: '18px', fontWeight: '600' }], 'label-sm': ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },
      transitionDuration: { 'state-change': '150ms', 'surface-enter': '250ms' },
      transitionTimingFunction: { 'state-change': 'ease-out', 'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)' },
      backgroundImage: { 'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))' },
    },
  },
};
