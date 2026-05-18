import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Assistant Manager Networks</h4>
                <h5>ZKB Group of Companies (C-PEC)</h5>
              </div>
              <h3>2017-18</h3>
            </div>
            <p>
              Provided technical expertise and troubleshooting for complex
              network issues, developed network strategies and policies, and
              maintained comprehensive network documentation, configurations,
              and budgets.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Manager Information Technology</h4>
                <h5>Rapid Empire Communication</h5>
              </div>
              <h3>2020-22</h3>
            </div>
            <p>
              Designed and maintained complex LAN, WAN, wireless, and
              cloud-based network architectures, oversaw firewalls, IDS, and
              encryption protocols, and led disaster recovery and business
              continuity planning.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Manager Information Technology</h4>
                <h5>GITCHIA Institute of Global Certification</h5>
              </div>
              <h3>2023-24</h3>
            </div>
            <p>
              Independently managed IT operations, networking, and
              infrastructure, enforced cybersecurity measures and security
              audits, configured Unifi access points, and built and optimized
              institutional websites.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Team Lead – IT</h4>
                <h5>The University of Lahore</h5>
              </div>
              <h3>2024-25</h3>
            </div>
            <p>
              Led IT support operations, enhanced network monitoring with
              LibreNMS for a 25% uptime gain, and streamlined ServiceDesk ticket
              workflows, cutting response times by 80% at UOL Teaching Hospital.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IT Systems Administrator</h4>
                <h5>Perception IT</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Administer ManageEngine Endpoint Central for enterprise-wide OS
              deployment, patching, and asset tracking across 1,500+ endpoints,
              implemented Odoo ERP, and aligned policies with ITIL and ISO/IEC
              20000 best practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
