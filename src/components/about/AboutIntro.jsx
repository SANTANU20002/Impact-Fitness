const aboutintro = '/assets/images/about/about-intro.webp';

export default function AboutIntro() {
  return (
    <section className="about-section about-intro">
      <div className="about-container">
        <img className="about-intro-image" src={aboutintro} width="1300" height="712" alt="Inside the gym" />
        <h2 className="about-title">About Impact Fitness</h2>
        <p>A gym isn’t just a place for exercise; it’s the place you go to unwind, socialize &amp; work out. The gym is a whole some experience. Some of the most successful facilities have several gym features that contribute to the kind of member experience that drives retention and sales. Our mission is to create a nurturing and empowering the environment where individuals of all ages, abilities, and fitness aspirations can thrive. A gym isn’t just a place for exercise; it’s the place you go to unwind, socialize &amp; work out. The gym is a whole some experience.</p>
        <p className="about-intro-lead">We understand that wellbeing is a multifaceted concept, which is why we offer holistic solutions that integrate physical, mental, and spiritual fitness.</p>
        <p>The gym is a whole experience. Some of the most successful facilities have several gym features that contribute to the kind of member experience that drives retention and sales. Our mission is to create a nurturing and empowe ring environment where individuals of all ages, abilities, and fitness aspirations can thrive.</p>
      </div>
    </section>
  );
}
