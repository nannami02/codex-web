import './globals.css';

export const metadata = {
  title: '난나미 | 포트폴리오',
  description: '배우며 만들고, 작은 아이디어를 웹으로 구현하는 난나미의 포트폴리오입니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
