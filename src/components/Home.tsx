import { usePageMeta } from '../lib/seo';
import { Opening } from './home/Opening';
import { ResumeLines } from './home/ResumeLines';
import { FanaticsPhoto } from './home/FanaticsPhoto';
import { FanaticsNumbers } from './home/FanaticsNumbers';
import { WorkPlates } from './home/WorkPlates';
import { SplitDemo } from './home/SplitDemo';
import { PhoneStrip } from './home/PhoneStrip';
import { ExperienceLines } from './home/ExperienceLines';
import { ToolPicker } from './home/ToolPicker';
import { SmallProjects } from './home/SmallProjects';
import { AboutBlock } from './home/AboutBlock';
import { ContactBand } from './home/ContactBand';
import { featuredProjects, profile } from '../content/portfolio';
import { SectionTitle, Wide } from './primitives';

export function Home() {
  usePageMeta({ title: `${profile.name} | ${profile.role}`, exactTitle: true, path: '/' });

  return (
    <>
      <Opening />
      <ResumeLines />
      <FanaticsPhoto />
      <FanaticsNumbers />
      <section className="plates-section" aria-labelledby="plates-title">
        <Wide>
          <SectionTitle id="plates-title">Selected work</SectionTitle>
          <WorkPlates projects={featuredProjects} />
        </Wide>
      </section>
      <SplitDemo />
      <PhoneStrip />
      <ExperienceLines />
      <ToolPicker />
      <SmallProjects />
      <AboutBlock />
      <ContactBand />
    </>
  );
}
