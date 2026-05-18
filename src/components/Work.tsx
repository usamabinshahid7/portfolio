import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    name: "Odoo Online ERP Implementation",
    category: "ERP Deployment",
    tools: "Odoo, CRM, Sales, Inventory, Studio",
    image: "/images/work-erp.svg",
  },
  {
    name: "Endpoint Central Deployment",
    category: "Endpoint Security",
    tools: "ManageEngine Endpoint Central, Patch Management",
    image: "/images/work-endpoint.svg",
  },
  {
    name: "Network Infrastructure & IT Labs",
    category: "Network Infrastructure",
    tools: "Routing, Switching, LAN/WAN",
    image: "/images/work-network.svg",
  },
  {
    name: "Enterprise Endpoint Management",
    category: "UEM Administration",
    tools: "Endpoint Central, MDM, RBAC, OS Imaging",
    image: "/images/work-uem.svg",
  },
  {
    name: "Network Monitoring & ITSM",
    category: "Monitoring & Helpdesk",
    tools: "LibreNMS, ServiceDesk Plus, APM",
    image: "/images/work-monitoring.svg",
  },
  {
    name: "Institutional Website Development",
    category: "Web Development",
    tools: "WordPress, SEO, Graphic Design",
    image: "/images/work-web.svg",
  },
];

const Work = () => {
  useGSAP(() => {
    // Recomputed on every ScrollTrigger refresh (resize, image load, HMR)
    // so the pin always reserves the correct amount of scroll space.
    const getTranslateX = () => {
      const box = document.getElementsByClassName("work-box");
      if (!box.length) return 0;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;
      return rect.width * box.length - (rectLeft + parentWidth) + padding;
    };

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${getTranslateX()}`,
        scrub: true,
        pin: true,
        // This section lives inside ScrollSmoother's transformed content.
        // Force transform-based pinning so the pin reserves real layout
        // space; otherwise position:fixed pinning collapses and the
        // sections below (Tech Stack, Contact) overlap it.
        pinType: "transform",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: () => -getTranslateX(),
      ease: "none",
    });

    // Recalculate once images have loaded (SVG dimensions settle late).
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
