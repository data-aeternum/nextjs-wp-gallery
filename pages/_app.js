import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import '../styles/global.css';

// Two Web fonts from Google Fonts: a display serif for headings and a
// clean sans-serif for body text. Each is exposed as a CSS variable.
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
});
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${playfair.variable} ${sourceSans.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
