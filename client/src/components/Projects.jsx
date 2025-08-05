import { useState, useEffect } from "react";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const resumeProjects = [
      {
        _id: "1",
        title: "Sign Language Recognition using LSTM",
        description:
          "A real-time Continuous Sign Language Detection System using Mediapipe and Flask. Built a Bidirectional LSTM model that translates recognized gestures into real-time sentences, enhancing accessibility.",
        technologies: ["Python", "Flask", "MediaPipe", "LSTM", "Deep Learning"],
        imageUrl: "/Screenshot 2025-08-04 at 7.54.43 PM.png",
      },
      {
        _id: "2",
        title: "XAI in Dermatology",
        description:
          "A deep learning model for skin lesion classification using EfficientNet-B0, Xception, and InceptionV3 on the HAM10000 dataset. Implemented Grad-CAM and SmoothGrad for clinical explainability.",
        technologies: ["TensorFlow", "Keras", "EfficientNet", "Grad-CAM", "XAI"],
        imageUrl: "/Screenshot 2025-08-04 at 8.00.27 PM.png",
      },
      {
        _id: "3",
        title: "Vehicle Speed Estimation for Traffic Monitoring",
        description:
          "Developed a real-time system using YOLOv8 and OpenCV to detect vehicles from video feeds and estimate their speeds, assisting in traffic surveillance and analysis.",
        technologies: ["YOLOv8", "OpenCV", "Python", "Deep Learning"],
        imageUrl: "/gallery.jpg",
      },
    ];

    setProjects(resumeProjects);
  }, []);

  if (loading) return <></>;

  return (
    <section className="text-center container" id="projects">
      <div className="row py-lg-5">
        <div className="col-lg-6 col-md-8 mx-auto">
          <h1 className="fw-light">My Projects</h1>
          <p className="lead text-body-secondary">
            A selection of my work in web development and AI research.
          </p>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {projects.map((project) => (
          <div className="col" key={project._id}>
            <div
              className="card h-100 border-0 shadow-sm project-card"
              style={{
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                overflow: "hidden",
              }}
            >
              {project.imageUrl && (
                <img
                  src={project.imageUrl}
                  className="card-img-top"
                  alt={project.title}
                  style={{ height: "180px", objectFit: "cover" }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{project.title}</h5>
                <p className="card-text">{project.description}</p>
                <div className="mt-3 d-flex flex-wrap gap-2">
                  {project.technologies?.map((tech, idx) => (
                    <span className="badge text-bg-secondary fw-light" key={idx}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add custom CSS hover globally */}
      <style jsx>{`
        .project-card:hover {
          transform: scale(1.03);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </section>
  );
};

export default Projects;
