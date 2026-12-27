import CopyUrl from "./CopyUrl";
import FocusOnComments from "./FocusOnComments";

// Product quick actions: share + smooth-scroll to comments.
const UsefulButtons = ({ title, commentCount }) => (
  <div className="flex flex-wrap items-center gap-2">
    <CopyUrl title={title} />
    <FocusOnComments count={commentCount} />
  </div>
);

export default UsefulButtons;
