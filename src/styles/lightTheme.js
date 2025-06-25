import { Noto_Sans } from 'next/font/google';

// Load Noto Sans via next/font/google
const notoSans = Noto_Sans({
  weight: ['400', '500', '600', '700'], // Regular, Medium, Semi Bold, Bold
  subsets: ['latin'],
  display: 'swap',
});

const lightTheme = {
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      main: '#162F6A',
    },
    secondary: {
      main: '#19857b',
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
      default: '#FFFFFF',
      paper: '#FFFFFF',
      highlight: '#EBEAEA',
    },
    text: {
      primary: '#150202',
      secondary: '#4F4F4F',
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
    h6: {
      fontWeight: 500,
      fontSize: '16px',
      '@media (min-width:900px)': {
        fontSize: '18px',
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

export default lightTheme;
