
import { bookmarkedJobs } from "../data/jobs";
import Cards from './Cards'
export default function JobGrid() {
  return (
    <div className="grid md:grid-cols-2 gap-6 overflow-scroll jbscroll_hidden ">
      {bookmarkedJobs.map((e) => (
        <Cards key={e.id} {...e} />
      ))}
    </div>
  );
}
