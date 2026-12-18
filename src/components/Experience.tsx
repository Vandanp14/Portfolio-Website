import { ExperienceLines } from './home/ExperienceLines';
import { FanaticsPhoto } from './home/FanaticsPhoto';

/** /experience: the Fanatics photo, then every role. */
export function Experience() {
  return (
    <>
      <FanaticsPhoto />
      <ExperienceLines heading={false} />
    </>
  );
}
