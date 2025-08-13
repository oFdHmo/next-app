import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.crtEffect}>
        <main className={styles.main}>
          {/* ファミコン風のヘッダー */}
          <header className={styles.header}>
            <div className={styles.pixelBorder}>
              <h1 className={styles.title}>YAMADA</h1>
              <div className={styles.subtitle}>PORTFOLIO</div>
            </div>
          </header>

          {/* メインコンテンツエリア */}
          <div className={styles.contentArea}>
            <div className={styles.pixelBox}>
              <h2 className={styles.sectionTitle}>ABOUT ME</h2>
              <p className={styles.description}>
                フルスタックエンジニアとして、モダンなWeb技術とレトロなゲームの両方を愛しています。
                ファミコン時代のシンプルで美しいデザイン哲学を現代のWeb開発に活かしています。
              </p>
            </div>

            <div className={styles.pixelBox}>
              <h2 className={styles.sectionTitle}>SKILLS</h2>
              <div className={styles.skillsGrid}>
                <div className={styles.skillItem}>React</div>
                <div className={styles.skillItem}>Next.js</div>
                <div className={styles.skillItem}>TypeScript</div>
                <div className={styles.skillItem}>Node.js</div>
                <div className={styles.skillItem}>Python</div>
                <div className={styles.skillItem}>Docker</div>
              </div>
            </div>

            <div className={styles.pixelBox}>
              <h2 className={styles.sectionTitle}>PROJECTS</h2>
              <div className={styles.projectsGrid}>
                <div className={styles.projectCard}>
                  <div className={styles.projectTitle}>Retro Game</div>
                  <div className={styles.projectDesc}>
                    ファミコン風のWebゲーム
                  </div>
                </div>
                <div className={styles.projectCard}>
                  <div className={styles.projectTitle}>Portfolio</div>
                  <div className={styles.projectDesc}>このサイト</div>
                </div>
                <div className={styles.projectCard}>
                  <div className={styles.projectTitle}>Blog System</div>
                  <div className={styles.projectDesc}>Next.js製ブログ</div>
                </div>
              </div>
            </div>
          </div>

          {/* ファミコン風のコントローラー */}
          <div className={styles.controller}>
            <div className={styles.dpad}>
              <div className={styles.dpadUp}></div>
              <div className={styles.dpadDown}></div>
              <div className={styles.dpadLeft}></div>
              <div className={styles.dpadRight}></div>
              <div className={styles.dpadCenter}></div>
            </div>
            <div className={styles.buttons}>
              <div className={styles.buttonA}>A</div>
              <div className={styles.buttonB}>B</div>
            </div>
          </div>
        </main>

        {/* レトロなフッター */}
        <footer className={styles.footer}>
          <div className={styles.pixelBorder}>
            <div className={styles.footerText}>
              © 2024 yamada - POWERED BY NINTENDO SPIRIT
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
