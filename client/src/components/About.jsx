const About = () => {
  return (
    <section className="container py-5" id="about">
      <div className="row align-items-center justify-content-center text-center text-lg-start">
        {/* Stylish Big Image Section */}
        <div className="col-12 col-lg-6 mb-4 mb-lg-0 d-flex justify-content-center">
          <div
            className="position-relative p-4 rounded-4 shadow-lg"
            style={{
              background: "linear-gradient(145deg, #f0f0f0, #ffffff)",
              borderRadius: "2rem",
              maxWidth: "400px",
              width: "100%",
              transition: "transform 0.3s ease-in-out",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src="/IMG_5517.jpg"
              alt="About"
              className="img-fluid rounded-4 shadow"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "2rem",
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="col-12 col-lg-6">
          <h1 className="display-4 fw-bold mb-4">About Me</h1>
          <p className="lead">
            I am Mohammed Farman S, from Ooty, The Nilgiris, currently pursuing a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning.
          </p>
          <p className="lead">
            I possess strong skills in Java, HTML, CSS, JavaScript, Python, Bootstrap, Vite, React, MongoDB, Mongoose, and expertise in Artificial Intelligence (AI), Machine Learning (ML), and Deep Learning (DL).
          </p>
          <p className="lead">
            My technical background enables me to design intelligent systems, develop responsive web applications, and create scalable backend solutions. I am seeking opportunities to contribute to innovative projects that combine web development and AI technologies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
