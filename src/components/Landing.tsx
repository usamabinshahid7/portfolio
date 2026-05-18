import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              USAMA BIN
              <br />
              <span>SHAHID</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Certified</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">UEM Specialist</div>
              <div className="landing-h2-2">Security Expert</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Security Expert</div>
              <div className="landing-h2-info-1">UEM Specialist</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
