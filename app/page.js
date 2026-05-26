
"use client";

import { motion } from "framer-motion";

export default function Home() {
  const projects = [
    {
      title: "Blacktown Hospital Works Support",
      image:
        "https://fv.com.au/hubfs/Blacktown%20Hospital%20compressed.jpg",
      location: "Blacktown, NSW",
      type: "Healthcare Refurbishment & Construction Support",
    },
    {
      title: "Sydney Uni Building G04 Bathroom Refurbishment",
      image:
        "https://www.sydney.edu.au/content/dam/campus-facilities-and-amenities/buildings/wilkinson-building.jpg",
      location: "Camperdown, NSW",
      type: "Internal Refurbishment Support",
    },
    {
      title: "Bondi Pavilion Full Refurbishment",
      image:
        "https://media4.architecturemedia.net/site_media/media/cache/a6/26/a6264a2aaa10eeb4dca381f58c764529.jpg",
      location: "Bondi, NSW",
      type: "Heritage Refurbishment Support",
    },
    {
      title: "Villawood Detention Centre Stage 2",
      image:
        "https://lirp.cdn-website.com/83ecb7e2/dms3rep/multi/opt/img01-453x292-1920w.jpg",
      location: "Villawood, NSW",
      type: "Staged Facility Upgrade Support",
    }
  ];

  return (
    <main style={{background:"#fff"}}>
      <header style={{
        position:"fixed",
        top:0,
        left:0,
        right:0,
        zIndex:100,
        background:"rgba(0,0,0,0.75)",
        backdropFilter:"blur(12px)",
        borderBottom:"1px solid rgba(255,255,255,0.1)"
      }}>
        <div style={{
          maxWidth:"1280px",
          margin:"0 auto",
          padding:"18px 24px",
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center"
        }}>
          <div>
            <div style={{
              color:"#fff",
              fontWeight:900,
              fontSize:"28px",
              letterSpacing:"0.03em"
            }}>
              AHC INTERIOR
            </div>

            <div style={{
              color:"#cbd5e1",
              fontSize:"11px",
              letterSpacing:"0.22em",
              textTransform:"uppercase",
              marginTop:"6px"
            }}>
              Engineering & Construction Support
            </div>
          </div>

          <nav style={{
            display:"flex",
            gap:"28px",
            color:"#fff",
            fontSize:"12px",
            fontWeight:700,
            textTransform:"uppercase",
            letterSpacing:"0.08em"
          }}>
            <span>Home</span>
            <span>Services</span>
            <span>Projects</span>
            <span>Process</span>
            <span>Contact</span>
          </nav>
        </div>
      </header>

      <section style={{
        minHeight:"100vh",
        display:"flex",
        alignItems:"center",
        backgroundImage:"linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2200&auto=format&fit=crop')",
        backgroundSize:"cover",
        backgroundPosition:"center",
        color:"#fff"
      }}>
        <div style={{
          maxWidth:"1280px",
          margin:"0 auto",
          padding:"0 24px"
        }}>
          <motion.div
            initial={{opacity:0,y:30}}
            animate={{opacity:1,y:0}}
            transition={{duration:0.8}}
            style={{maxWidth:"900px"}}
          >
            <div style={{
              textTransform:"uppercase",
              letterSpacing:"0.28em",
              fontSize:"13px",
              fontWeight:700,
              marginBottom:"24px"
            }}>
              Residential Engineering & Construction Support Company
            </div>

            <h1 style={{
              fontSize:"76px",
              lineHeight:"1.05",
              fontWeight:900,
              letterSpacing:"-0.05em",
              margin:"0 0 28px"
            }}>
              Structural Engineering Solutions Designed Around Real Construction Outcomes
            </h1>

            <p style={{
              fontSize:"22px",
              lineHeight:"1.8",
              color:"#e2e8f0",
              maxWidth:"780px"
            }}>
              AHC INTERIOR provides residential engineering consultancy and practical construction support services for homeowners, builders and developers across Sydney and New South Wales.
            </p>
          </motion.div>
        </div>
      </section>

      <section style={{
        padding:"110px 24px",
        background:"#f8fafc"
      }}>
        <div style={{
          maxWidth:"1280px",
          margin:"0 auto"
        }}>
          <div style={{
            marginBottom:"70px"
          }}>
            <div style={{
              textTransform:"uppercase",
              letterSpacing:"0.24em",
              fontSize:"12px",
              fontWeight:700,
              color:"#64748b",
              marginBottom:"16px"
            }}>
              Projects
            </div>

            <h2 style={{
              fontSize:"58px",
              lineHeight:"1.1",
              fontWeight:900,
              letterSpacing:"-0.05em",
              margin:"0 0 24px"
            }}>
              Residential, Refurbishment & Construction Support Experience
            </h2>

            <p style={{
              fontSize:"20px",
              lineHeight:"1.8",
              color:"#475569",
              maxWidth:"900px"
            }}>
              Our project experience includes residential house extensions, granny flats, retaining walls, bathroom refurbishments, healthcare coordination and staged facility upgrade support.
            </p>
          </div>

          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",
            gap:"32px"
          }}>
            {projects.map((project)=>(
              <div key={project.title} style={{
                background:"#fff",
                borderRadius:"32px",
                overflow:"hidden",
                border:"1px solid #e2e8f0",
                boxShadow:"0 10px 35px rgba(15,23,42,0.06)"
              }}>
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width:"100%",
                    height:"280px",
                    objectFit:"cover"
                  }}
                />

                <div style={{padding:"32px"}}>
                  <div style={{
                    fontSize:"12px",
                    letterSpacing:"0.18em",
                    textTransform:"uppercase",
                    color:"#64748b",
                    fontWeight:700,
                    marginBottom:"10px"
                  }}>
                    {project.location}
                  </div>

                  <div style={{
                    fontSize:"11px",
                    letterSpacing:"0.16em",
                    textTransform:"uppercase",
                    color:"#94a3b8",
                    fontWeight:700,
                    marginBottom:"18px"
                  }}>
                    {project.type}
                  </div>

                  <h3 style={{
                    fontSize:"30px",
                    lineHeight:"1.2",
                    fontWeight:900,
                    letterSpacing:"-0.03em",
                    margin:"0 0 16px"
                  }}>
                    {project.title}
                  </h3>

                  <div style={{
                    color:"#475569",
                    lineHeight:"1.9",
                    fontSize:"15px"
                  }}>
                    • Structural review and documentation<br/>
                    • Builder and consultant coordination<br/>
                    • Construction-stage support<br/>
                    • Australian Standards compliance focus
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{
        padding:"110px 24px"
      }}>
        <div style={{
          maxWidth:"1280px",
          margin:"0 auto",
          display:"grid",
          gridTemplateColumns:"1fr 1fr",
          gap:"70px",
          alignItems:"center"
        }}>
          <div>
            <div style={{
              textTransform:"uppercase",
              letterSpacing:"0.24em",
              fontSize:"12px",
              fontWeight:700,
              color:"#64748b",
              marginBottom:"16px"
            }}>
              Engineering Process
            </div>

            <h2 style={{
              fontSize:"58px",
              lineHeight:"1.1",
              fontWeight:900,
              letterSpacing:"-0.05em",
              margin:"0 0 28px"
            }}>
              A Structured Approach To Project Delivery
            </h2>

            <p style={{
              fontSize:"20px",
              lineHeight:"1.9",
              color:"#475569"
            }}>
              Practical engineering support from design through construction with a focus on buildable and cost-effective outcomes.
            </p>
          </div>

          <div style={{
            background:"#fff",
            borderRadius:"36px",
            padding:"22px",
            border:"1px solid #e2e8f0",
            boxShadow:"0 10px 35px rgba(15,23,42,0.06)"
          }}>
            <img
              src="https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1800&auto=format&fit=crop"
              style={{
                width:"100%",
                height:"340px",
                objectFit:"cover",
                borderRadius:"28px"
              }}
            />
          </div>
        </div>
      </section>

      <section style={{
        padding:"110px 24px",
        background:"#f8fafc"
      }}>
        <div style={{
          maxWidth:"1280px",
          margin:"0 auto",
          textAlign:"center"
        }}>
          <div style={{
            textTransform:"uppercase",
            letterSpacing:"0.24em",
            fontSize:"12px",
            fontWeight:700,
            color:"#64748b",
            marginBottom:"16px"
          }}>
            Contact
          </div>

          <h2 style={{
            fontSize:"58px",
            lineHeight:"1.1",
            fontWeight:900,
            letterSpacing:"-0.05em",
            margin:"0 0 40px"
          }}>
            Discuss Your Next Project
          </h2>

          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",
            gap:"28px",
            marginTop:"40px"
          }}>
            <div style={{
              background:"#fff",
              borderRadius:"30px",
              padding:"34px",
              border:"1px solid #e2e8f0"
            }}>
              <h3 style={{fontSize:"28px",fontWeight:900}}>Phone</h3>
              <p style={{color:"#475569"}}>0402766466</p>
            </div>

            <div style={{
              background:"#fff",
              borderRadius:"30px",
              padding:"34px",
              border:"1px solid #e2e8f0"
            }}>
              <h3 style={{fontSize:"28px",fontWeight:900}}>Email</h3>
              <p style={{color:"#475569"}}>office@ahcinterior.com.au</p>
            </div>

            <div style={{
              background:"#fff",
              borderRadius:"30px",
              padding:"34px",
              border:"1px solid #e2e8f0"
            }}>
              <h3 style={{fontSize:"28px",fontWeight:900}}>Office</h3>
              <p style={{color:"#475569"}}>
                Unit G01, 5 Money Close<br/>
                Rouse Hill NSW 2155
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
