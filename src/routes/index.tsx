import {createFileRoute, Link} from '@tanstack/react-router'
import {Terminal} from "lucide-react";
import {dummySkills} from "#/lib/dummy-skills.ts";
import SkillCard from "#/components/SkillCard.tsx";

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div id="home">
      <section className="hero">
          <div className="copy" >
            <h1>
                The Registry for <br/>
                <span className="text-gradient">
                    Agentic Intelligence
                </span>
            </h1>
              <p>A high-performance Skills,Discover publish </p>
          </div>
              <div className="actions">
                  <Link to="/skills" className="btn-primary">
                      <Terminal size={18}/>
                      <span>Browse Registry</span>
                  </Link>
                  <Link to="/skills/new" className="btn-primary">
                     Publish Skill
                  </Link>
              </div>
      </section>
        <section className="latest">
            <div className="space-y-2">
                <h2>
                    Recently Created <span
                className="text-gradient">Skills</span>
                </h2>
                <p>
                    {" "}
                    Latest skills loaded from Firestore in descending creation order
                </p>
            </div>
            <div>
                {dummySkills.length > 0 ?(
                    <div className="skills-grid">
                        {dummySkills.map((skill) => (
                            <SkillCard key={skill.id} {...skill} />
                        ))}
                    </div>
                ):(
                        <p>No skills have create yet</p>
                        )}
            </div>
        </section>
    </div>
  )
}
