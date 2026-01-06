import Image from 'next/image';

export default function AboutPage() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3>My Story</h3>
            <p>I'm a passionate creative professional with a love for bringing ideas to life...</p>
            <div className="skills">
              <h4>Skills & Technologies</h4>
              <div className="skill-tags">
                <span className="skill-tag">HTML & CSS</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">React</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <Image src="/myPhoto.png" alt="Ahmed Manai" width={350} height={400} className="image-placeholder" />
          </div>
        </div>
      </div>
    </section>
  );
}