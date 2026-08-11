import { motion } from "framer-motion";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="availability">
            <span />
            Available for opportunities
          </div>

          <p className="eyebrow">Hi, I'm</p>

          <h1>
            Sandhya
            <span className="gradient-text">
              Full Stack Developer.
            </span>
          </h1>

          <p className="hero-text">
            I'm a Full Stack (MERN) Developer with 1 year of professional
            experience, specializing in building responsive, user-focused
            and scalable web applications using React.js, Next.js,
            JavaScript, Node.js, Express.js and MongoDB.
          </p>

          {/* ACTION BUTTONS */}
          <div className="hero-actions">

            <a
              className="button primary"
              href="#projects"
            >
              View My Work
              <Icon name="arrow" size={18} />
            </a>

            <a
              className="button secondary"
              href="#contact"
            >
              Let's Connect
              <Icon name="external" size={17} />
            </a>

            <a
              className="button secondary"
              href="/resume.pdf"
              download
            >
              Download Resume
              <Icon name="external" size={17} />
            </a>

          </div>

          {/* SOCIAL LINKS */}
          <div className="social-row">

            <a
              href="https://github.com/sandhya7819"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Icon name="github" size={20} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/sandhya-028406281/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Icon name="linkedin" size={20} />
              LinkedIn
            </a>

            <span className="social-line" />

            <span className="muted">
              Muzaffarnagar, India
            </span>

          </div>
        </motion.div>


        {/* RIGHT CODE CARD */}
        <motion.div
          className="hero-visual"
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            delay: 0.12
          }}
        >

          <div className="code-card glass">

            {/* WINDOW HEADER */}
            <div className="window-bar">
              <i />
              <i />
              <i />

              <span>
                <Icon
                  name="code"
                  size={16}
                />
              </span>
            </div>


            {/* CODE */}
            <div className="code-body">

              <div>
                <b className="purple">
                  const
                </b>{" "}
                developer ={" "}
                <span className="white">
                  {"{"}
                </span>
              </div>

              <div className="indent">
                <b className="cyan">
                  name
                </b>
                :{" "}
                <em>
                  "Sandhya"
                </em>
                ,
              </div>

              <div className="indent">
                <b className="cyan">
                  role
                </b>
                :{" "}
                <em>
                  "Full Stack (MERN) Developer"
                </em>
                ,
              </div>

              <div className="indent">
                <b className="cyan">
                  experience
                </b>
                :{" "}
                <em>
                  "1 year"
                </em>
                ,
              </div>

              <div className="indent">
                <b className="cyan">
                  stack
                </b>
                :{" "}
                <em>
                  "MERN + Next.js"
                </em>
                ,
              </div>

              <div className="indent">
                <b className="cyan">
                  focus
                </b>
                :{" "}
                <em>
                  "Clean & Scalable Web Apps"
                </em>
              </div>

              <div>
                <span className="white">
                  {"}"}
                </span>
                ;
              </div>

            </div>


            {/* TECHNOLOGY STRIP */}
            <div className="stack-strip">

              <span>React.js</span>
              <span>Next.js</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
              <span>Tailwind CSS</span>

            </div>

          </div>


          {/* FLOATING CARD */}
          <div className="floating-card glass">

            <span className="floating-icon">
              <Icon
                name="spark"
                size={19}
              />
            </span>

            <div>
              <small>
                Currently
              </small>

              <strong>
                Building & Learning
              </strong>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}