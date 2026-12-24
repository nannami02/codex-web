'use client';

import { useState } from 'react';

export default function Home() {
  const [isGreeting, setIsGreeting] = useState(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="난나미 홈">
          <span className="brand-mark">N</span>
          <span>nannami</span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#about">소개</a>
          <a href="#projects">작업</a>
          <a href="#contact">연락</a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> 천천히, 하나씩 만드는 중</p>
          <h1>안녕하세요,<br /><span>난나미</span>입니다.</h1>
          <p className="hero-description">
            작은 아이디어를 직접 만들고, 새로운 것을 배우며<br className="desktop-break" /> 나만의 웹 경험을 쌓아가고 있어요.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">작업 구경하기 <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="#about">저를 소개할게요</a>
          </div>
        </div>
        <div className="hero-art" aria-label="포트폴리오 장식">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card">
            <span className="art-spark">✳</span>
            <span className="art-small">LEARNING BY MAKING</span>
            <strong>make<br />it real.</strong>
            <span className="art-signature">— nannami</span>
          </div>
          <span className="art-star star-one">✦</span>
          <span className="art-star star-two">✳</span>
        </div>
      </section>

      <section className="hello-strip">
        <div className="section-wrap hello-inner">
          <div>
            <p className="eyebrow">A LITTLE INTERACTION</p>
            <h2>{isGreeting ? '반가워 나미야!' : '버튼을 눌러 인사해 주세요.'}</h2>
          </div>
          <button className="button button-light" onClick={() => setIsGreeting(!isGreeting)}>
            {isGreeting ? '한 번 더 인사하기' : '난나미에게 인사하기'} <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">ABOUT ME</p>
          <h2>배우는 과정을<br />기록하고 있어요.</h2>
        </div>
        <div className="about-copy">
          <p>안녕하세요, 난나미입니다. 웹 개발을 배우며 아이디어를 화면 위에 하나씩 구현하고 있어요.</p>
          <p>작은 버튼 하나부터 시작해, 보기 편하고 사용하기 좋은 페이지를 만들어가는 것이 목표예요. 이곳에 새로운 작업과 배운 내용을 차곡차곡 정리할게요.</p>
          <div className="interest-list" aria-label="관심 기술">
            <span>HTML · CSS</span><span>JavaScript</span><span>Next.js</span><span>UI 디자인</span>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-wrap">
          <div className="projects-heading">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>작업 기록</h2>
            </div>
            <p>하나씩 만들어가며<br />이곳을 채워갈게요.</p>
          </div>
          <article className="project-card">
            <div className="project-art">
              <span className="project-number">PROJECT 01</span>
              <div className="mini-window">
                <span className="window-dots"><i /><i /><i /></span>
                <span className="mini-hi">반가워 나미야!</span>
                <span className="mini-button">난나미</span>
              </div>
              <span className="project-art-label">FIRST HELLO</span>
            </div>
            <div className="project-info">
              <div className="project-title-row">
                <div><p className="project-kind">첫 번째 웹 인터랙션</p><h3>난나미의 인사 버튼</h3></div>
                <a className="round-link" href="https://github.com/nannami02/codex-web" target="_blank" rel="noreferrer" aria-label="GitHub 저장소 보기">↗</a>
              </div>
              <p className="project-description">버튼을 누르면 인사가 바뀌는 작은 페이지에서 시작해, Next.js로 포트폴리오를 만들고 있어요.</p>
              <div className="project-tags"><span>Next.js</span><span>React</span><span>CSS</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <p className="eyebrow">LET&apos;S CONNECT</p>
        <h2>다음 이야기도<br /><span>함께 만들어요.</span></h2>
        <p>새로운 작업과 배운 내용을 계속 업데이트할게요.</p>
        <a className="button button-dark" href="https://github.com/nannami02" target="_blank" rel="noreferrer">GitHub 방문하기 <span aria-hidden="true">↗</span></a>
      </section>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">N</span><span>nannami</span></a>
        <span>© 2026 Nannami. Made with care.</span>
        <a href="#home">맨 위로 ↑</a>
      </footer>
    </main>
  );
}
