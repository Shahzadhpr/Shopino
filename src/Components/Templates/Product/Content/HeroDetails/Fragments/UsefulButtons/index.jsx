import CopyUrl from "./CopyUrl";
import FocusOnComments from "./FocusOnComments";

// Product quick actions: share + jump to comments.
const UsefulButtons = ({ title }) => (
  <div className="flex items-center gap-2">
    <CopyUrl title={title} />
    <FocusOnComments />
  </div>
);

export default UsefulButtons;
