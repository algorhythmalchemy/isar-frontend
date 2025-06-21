import { Noto_Sans } from 'next/font/google';

// Load Noto Sans via next/font/google
const notoSans = Noto_Sans({
  weight: ['400', '500', '600', '700'], // Regular, Medium, Semi Bold, Bold
  subsets: ['latin'],
  display: 'swap',
});
const darkTheme = {
  cssVariables: true,
  colorSchemes: {
    dark: true,
  },
  defaultColorScheme: 'dark',
  palette: {
    mode: 'dark',
    primary: {
      main: '#000000',
    },
    error: {
      main: '#DC3545',
    },
    success: {
      main: '#198754',
    },
    warning: {
      main: '#FFC107',
    },
    info: {
      main: '#0D6EFD',
    },

    background: {
      paper: '#121212',
      default: '#121212',
      highlight: '#EBEAEA',
    },
    text: {
      primary: '#fff',
      secondary: 'rgba(255, 255, 255, 0.7)',
    },
  },
  typography: {
    fontFamily: [notoSans.style.fontFamily].join(','),

    // Heading 1
    h1: {
      fontWeight: 700, // Bold as default weight for h1
      fontSize: '24px', // mobile default
      '@media (min-width:900px)': {
        fontSize: '36px',
      },
    },
    // Heading 2
    h2: {
      fontWeight: 700,
      fontSize: '20px',
      '@media (min-width:900px)': {
        fontSize: '24px',
      },
    },
    // Heading 3 / Subtitle
    h3: {
      fontWeight: 700,
      fontSize: '16px',
      '@media (min-width:900px)': {
        fontSize: '20px',
      },
    },
    // Paragraph 1 (body1)
    body1: {
      fontWeight: 400,
      fontSize: '14px',
      '@media (min-width:900px)': {
        fontSize: '16px',
      },
    },
    // Paragraph 2 (body2)
    body2: {
      fontWeight: 400,
      fontSize: '12px',
      '@media (min-width:900px)': {
        fontSize: '14px',
      },
    },
    // Small Text 1 (caption)
    caption: {
      fontWeight: 600,
      fontSize: '10px',
      '@media (min-width:900px)': {
        fontSize: '12px',
      },
    },
  },
};

export default darkTheme;
